// CRIANDO NOSSA PRIMEIRA CLASSE
class Pessoa {
    // ATRIBUTOS
    nome;
    idade;
}

// CRIANDO UM NOVO OBJETO (INSTANCIA)
const pessoa1 = new Pessoa();
console.log(pessoa1);

// APLICANDO VALORES AOS ATRIBUTOS
pessoa1.nome = "Ryan";
console.log(pessoa1.nome);
pessoa1.idade = 21;
console.log(pessoa1.idade);
console.log(pessoa1);


// CRIANDO OUTRO OBJETO (INSTANCIA) 
// CRIANDO OUTRA PESSOA
const pessoa2 = new Pessoa();
pessoa2.nome = "Helena";
pessoa2.idade = 19;
console.log(pessoa2);

