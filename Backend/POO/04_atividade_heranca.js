class Bruxo {
    nome;
    constructor(nome){
        this.nome = nome;
    }

    apresentar(){
        return `${this.nome}`;
    }
}

class PessoaFisica extends Bruxo {
    cpf;
    constructor(nome, idade, feitico){
        super(nome);
        this.idade = idade;
        this.feitico = feitico;
    }
}

class PessoaMagica extends Bruxo {
    cnpj;
    constructor(nome, cnpj){
        super(nome);
        this.cnpj = cnpj;
    }
}

const ana = new PessoaMagica("Ana", 25, "Transformação");
console.log(ana.apresentar());
const Empresa = new PessoaJuridica
("Empresa X", "12.345.678/0001-90");
console.log(Empresa.apresentar());