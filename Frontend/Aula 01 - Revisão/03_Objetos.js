const pais = "Brasil 211000000 Brasilia 14000000";

const Pais = {
    "nome": "Brasil",
    "capital": "Brasilia",
    "populacao": 211000000,
    "populacaoCapital": 14000000,
    "idioma": "Português",
    "regiao" : {
        "sudeste" : ["São Paulo", "Rio de Janeiro", "Minas Gerais", "Espirito Santo"],
        "sul" : ["Paraná", "Santa Catarina", "Rio Grande do Sul"],
        "norte" : ["Acre", "Amapá", "Amazonas", "Pará", "Roraima", "Rondônia", "Tocantins"],
    }
}

const transacao = {
    "chavePix" : "49201595875",
    "valor" : 1500.00
} 

console.log(pais.idioma);
console.log(pais.regiao.sul);

// let nome = pais.nome;
// let  capital  = pais.capital;
// let populacao = pais.populacao;
// let idioma = pais.idioma;
let {nome, capital, populacao, idioma} = pais;
console.log(nome, capital, populacao, idioma);

