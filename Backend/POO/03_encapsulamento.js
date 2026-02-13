class Pessoa {
    // ATRIBUTO PRIVADO
    #documento;

    // ATRIBUTO PÚBLICO
    nome;
    idade;

    constructor(nome, idade, documento) {
        this.nome = nome;
        this.idade = idade;
        this.#documento = documento; //PRIVADO
    }
    apresentar() {
        return `${this.nome}, ${this.idade}`;
    }
    mostrarDocumento() {
        return this.#documento;
    }
}


const pessoa1 = new Pessoa('Ryan', 25, '000.000.000.01');
//console.log(pessoa1.#documento);

console.log(pessoa1.apresentar);
