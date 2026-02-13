// Instagram-like Backend Simulation - Robust and Feature-rich
// Run: node instagramBackend.js

const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'db_insta.json');

// =========== UTILIDADES ============
function genId(prefix = '') {
  return prefix + Math.random().toString(36).substr(2, 9);
}

function nowISO() {
  return new Date().toISOString();
}

// =========== VALIDADOR ============
class Validator {
  static validarUsername(un) {
    return typeof un === 'string' && /^[a-zA-Z0-9._]{3,30}$/.test(un);
  }
  static validarEmail(e) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }
  static validarCaption(c) {
    return typeof c === 'string' && c.length <= 2200;
  }
}

// =========== ENTIDADES ============
class User {
  constructor(username, email, displayName = '', isPrivate = false) {
    if (!Validator.validarUsername(username)) throw new Error('Username inválido');
    if (!Validator.validarEmail(email)) throw new Error('Email inválido');
    this.id = genId('u_');
    this.username = username;
    this.email = email;
    this.displayName = displayName || username;
    this.isPrivate = !!isPrivate;
    this.followers = new Set();
    this.following = new Set();
    this.posts = [];
    this.createdAt = nowISO();
  }

  follow(other) {
    if (other.id === this.id) return false;
    other.followers.add(this.id);
    this.following.add(other.id);
    return true;
  }

  unfollow(other) {
    other.followers.delete(this.id);
    this.following.delete(other.id);
    return true;
  }

  toJSON() {
    return {
      id: this.id,
      username: this.username,
      displayName: this.displayName,
      isPrivate: this.isPrivate,
      followersCount: this.followers.size,
      followingCount: this.following.size,
      postsCount: this.posts.length,
      createdAt: this.createdAt,
    };
  }
}

class Media {
  constructor(type, url, width = 0, height = 0) {
    this.id = genId('m_');
    this.type = type; // 'image' or 'video'
    this.url = url; // simulated URL/path
    this.width = width;
    this.height = height;
  }
}

class Comment {
  constructor(userId, text) {
    this.id = genId('c_');
    this.userId = userId;
    this.text = text;
    this.createdAt = nowISO();
    this.flagged = false;
  }
}

class Post {
  constructor(authorId, caption = '', media = [], hashtags = [], location = null, scheduledAt = null) {
    if (!Validator.validarCaption(caption)) throw new Error('Legenda inválida');
    this.id = genId('p_');
    this.authorId = authorId;
    this.caption = caption;
    this.media = media; // array of Media
    this.hashtags = hashtags.map(h => h.replace(/^#/, '').toLowerCase());
    this.location = location;
    this.createdAt = nowISO();
    this.publishedAt = scheduledAt ? null : this.createdAt;
    this.scheduledAt = scheduledAt;
    this.likes = new Set();
    this.comments = [];
    this.archived = false;
  }

  like(userId) {
    this.likes.add(userId);
  }

  unlike(userId) {
    this.likes.delete(userId);
  }

  addComment(comment) {
    this.comments.push(comment);
  }

  publish() {
    if (!this.publishedAt) this.publishedAt = nowISO();
  }

  toSummary() {
    return {
      id: this.id,
      authorId: this.authorId,
      caption: this.caption,
      hashtags: this.hashtags,
      mediaCount: this.media.length,
      likes: this.likes.size,
      comments: this.comments.length,
      publishedAt: this.publishedAt,
      scheduledAt: this.scheduledAt,
    };
  }
}

// =========== BANDO DE DADOS SIMPLES ============
class Database {
  constructor() {
    this.users = {};
    this.posts = {};
    this.hashtags = {}; // hashtag -> count
    this.load();
  }

  addUser(user) {
    this.users[user.id] = user;
    this.save();
  }

  addPost(post) {
    this.posts[post.id] = post;
    // index hashtags
    post.hashtags.forEach(h => {
      this.hashtags[h] = (this.hashtags[h] || 0) + 1;
    });
    if (this.users[post.authorId]) this.users[post.authorId].posts.push(post.id);
    this.save();
  }

  updatePost(post) {
    this.posts[post.id] = post;
    this.save();
  }

  save() {
    try {
      const data = {
        users: Object.values(this.users).map(u => ({...u, followers: Array.from(u.followers), following: Array.from(u.following)})),
        posts: Object.values(this.posts).map(p => ({
          ...p,
          likes: Array.from(p.likes),
          comments: p.comments
        })),
        hashtags: this.hashtags,
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    } catch (err) {
      console.error('Erro salvando DB:', err.message);
    }
  }

  load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf8');
        const data = JSON.parse(raw);
        (data.users || []).forEach(u => {
          const user = new User(u.username, u.email, u.displayName, u.isPrivate);
          user.id = u.id;
          user.createdAt = u.createdAt;
          user.followers = new Set(u.followers || []);
          user.following = new Set(u.following || []);
          user.posts = u.posts || [];
          this.users[user.id] = user;
        });
        (data.posts || []).forEach(p => {
          const post = new Post(p.authorId, p.caption, p.media, p.hashtags, p.location, p.scheduledAt);
          post.id = p.id;
          post.createdAt = p.createdAt;
          post.publishedAt = p.publishedAt;
          post.likes = new Set(p.likes || []);
          post.comments = p.comments || [];
          post.archived = p.archived || false;
          this.posts[post.id] = post;
        });
        this.hashtags = data.hashtags || {};
      }
    } catch (err) {
      console.error('Erro carregando DB:', err.message);
    }
  }
}

// =========== SERVIÇOS ============
class ModerationService {
  constructor() {
    this.offensiveWords = ['badword', 'spamword'];
  }
  autoModerateText(text) {
    const lowered = text.toLowerCase();
    return this.offensiveWords.some(w => lowered.includes(w));
  }
  moderateComment(comment) {
    if (this.autoModerateText(comment.text)) comment.flagged = true;
  }
}

class SchedulerService {
  constructor(db, moderation) {
    this.db = db;
    this.moderation = moderation;
    this.timers = {};
    this.initExisting();
  }

  initExisting() {
    Object.values(this.db.posts).forEach(p => {
      if (p.scheduledAt && !p.publishedAt) {
        this.schedulePost(p.id, new Date(p.scheduledAt));
      }
    });
  }

  schedulePost(postId, when) {
    const ms = when.getTime() - Date.now();
    if (ms <= 0) return this.publishNow(postId);
    if (this.timers[postId]) clearTimeout(this.timers[postId]);
    this.timers[postId] = setTimeout(() => this.publishNow(postId), ms);
  }

  publishNow(postId) {
    const p = this.db.posts[postId];
    if (!p) return;
    p.publish();
    // auto-moderate caption
    if (this.moderation.autoModerateText(p.caption)) {
      p.archived = true;
    }
    this.db.updatePost(p);
    console.log(`📣 Post ${postId} publicado em ${p.publishedAt}`);
  }
}

class AnalyticsService {
  constructor(db) { this.db = db; }
  topPosts(limit = 5) {
    return Object.values(this.db.posts)
      .filter(p => p.publishedAt && !p.archived)
      .sort((a,b) => (b.likes.size + b.comments.length) - (a.likes.size + a.comments.length))
      .slice(0, limit)
      .map(p => p.toSummary());
  }
  trendingHashtags(limit = 10) {
    return Object.entries(this.db.hashtags)
      .sort((a,b) => b[1] - a[1])
      .slice(0, limit)
      .map(([h,c]) => ({ hashtag: h, count: c }));
  }
  engagementForUser(userId) {
    const posts = (this.db.users[userId] || {posts:[]}).posts.map(id => this.db.posts[id]).filter(Boolean);
    const totalLikes = posts.reduce((s,p)=>s+p.likes.size,0);
    const totalComments = posts.reduce((s,p)=>s+p.comments.length,0);
    const avg = posts.length ? ((totalLikes+totalComments)/posts.length).toFixed(2) : 0;
    return { posts: posts.length, totalLikes, totalComments, avgPerPost: avg };
  }
}

// =========== DEMONSTRAÇÃO / USO ============
console.log('📸 Iniciando backend Instagram simulado...\n');
const db = new Database();
const mod = new ModerationService();
const scheduler = new SchedulerService(db, mod);
const analytics = new AnalyticsService(db);

// Criar usuários de exemplo
const alice = new User('alice.dev', 'alice@example.com', 'Alice Dev');
const bob = new User('bob.codes', 'bob@example.com', 'Bob Codes');
db.addUser(alice);
db.addUser(bob);

// Interações: follow
alice.follow(bob);

// Criar post imediato e agendado
const media1 = new Media('image', '/media/alice-1.jpg', 1080, 1080);
const post1 = new Post(alice.id, 'Hello from the new backend! #dev #nodejs', [media1], ['dev','nodejs']);
db.addPost(post1);

// Agendar publicação para 5 segundos no futuro (simulação)
const when = new Date(Date.now() + 5000);
const media2 = new Media('image', '/media/alice-2.jpg', 1200, 800);
const post2 = new Post(alice.id, 'Scheduled post with sensitive word: spamword', [media2], ['scheduled','test'], null, when.toISOString());
post2.scheduledAt = when.toISOString();
db.addPost(post2);
scheduler.schedulePost(post2.id, when);

// Likes e comentários
post1.like(bob.id);
const comment1 = new Comment(bob.id, 'Nice post!');
mod.moderateComment(comment1);
post1.addComment(comment1);
db.updatePost(post1);

// Relatórios rápidos
console.log('\n🔎 Top posts:');
console.log(analytics.topPosts(5));

console.log('\n🔎 Trending hashtags:');
console.log(analytics.trendingHashtags(10));

console.log('\n🔎 Engagement Alice:');
console.log(analytics.engagementForUser(alice.id));

console.log('\n⏳ Aguardando publicação agendada (5s)...');

// Ao final, exportar objetos para possível importação
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { User, Media, Post, Comment, Database, ModerationService, SchedulerService, AnalyticsService, db, scheduler, analytics };
}
