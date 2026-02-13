class Bruxo {
    nome;
    idade;
    feitico;
    casa;
    nivelMagia;
    #nivelEnergia = 100;

    constructor(nome, idade, feitico, casa, nivelMagia, nivelEnergia) {
        this.nome = nome;
        this.idade = idade;
        this.feitico = feitico;
        this.casa = casa;
        this.nivelMagia = nivelMagia;
        this.#nivelEnergia = nivelEnergia;
        
    }
}