class Pessoa {
    nome;
    constructor(nome){
        this.nome = nome;
    }

    apresentar(){
        return `${this.nome}`;
    }
}

class PessoaFisica extends Pessoa {
    cpf;
    constructor(nome, cpf){
        super(nome);
        this.cpf = cpf;
    }
}

class PessoaJuridica extends Pessoa {
    cnpj;
    constructor(nome, cnpj){
        super(nome);
        this.cnpj = cnpj;
    }
}

const ana = new PessoaFisica("Ana", "123.456.789-00");
console.log(ana.apresentar());
const Empresa = new PessoaJuridica("Empresa X", "12.345.678/0001-90");
console.log(Empresa.apresentar());


