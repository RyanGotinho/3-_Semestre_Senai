class Heroi {
    nome;
    idade;
    feitico
    // Atributo privado
    #nivelEnergia = 100;

    constructor(nome, idade, feitico, nivelEnergia) {
        this.nome = nome;
        this.idade = idade;
        this.feitico = feitico;
        this.#nivelEnergia = nivelEnergia;
    }
    apresentar() {
        return `${this.nome}, ${this.idade}, ${this.feitico}, ${this.#nivelEnergia}`;
    }
}

class HeroiFisico extends Heroi {
    #identidadeSecreta;
    constructor(nome, idade, feitico, nivelEnergia, identidadeSecreta) {
        super(nome, idade, feitico, nivelEnergia);
        this.#identidadeSecreta = identidadeSecreta;
    }
    apresentar() {
        return `${super.apresentar()} | Identidade Secreta: ${this.#identidadeSecreta}`;
    }
}

class vilao extends Heroi {
    #planoMaldoso;
    constructor(nome, idade, feitico, nivelEnergia, planoMaldoso) {
        super(nome, idade, feitico, nivelEnergia);
        this.#planoMaldoso = planoMaldoso;
    }
    apresentar() {
        return `${super.apresentar()} | Plano Maldoso: ${this.#planoMaldoso}`;
    }
}

const heroi1 = new HeroiFisico("Superman", 30, "Voo", 100, "Clark Kent");
console.log(heroi1.apresentar());
const vilao1 = new vilao("Lex Luthor", 45, "Inteligência", 80, "Dominação Mundial");
console.log(vilao1.apresentar()); 