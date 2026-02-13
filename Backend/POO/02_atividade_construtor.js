class Construtor {
    constructor(nome, idade, cidade, diaria) {
       
    //    ATRIBUTOS
        this.nome = nome;
        this.idade = idade;
        this.cidade = cidade;
        this.diaria = diaria;
    }
}

const construtor1 = new Construtor("Ryan", 21, "São Paulo", 750);
const construtor2 = new Construtor("Helena", 19, "Rio de Janeiro", 800);
// CONSTRUTOR 1
console.log(construtor1.nome);
console.log(construtor1.idade);
console.log(construtor1.cidade);
console.log(construtor1.diaria);
// CHAMANDO TUDO DE UMA VEZ
console.log(construtor1);

// ---------------------------------------------------------------------------------------------

// CONSTRUTOR 2
console.log(construtor2.nome);
console.log(construtor2.idade);
console.log(construtor2.cidade);
console.log(construtor2.diaria);
// CHAMANDO TUDO DE UMA VEZ
console.log(construtor2);


