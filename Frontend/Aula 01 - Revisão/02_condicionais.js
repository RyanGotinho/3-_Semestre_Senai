let Idade = 15;

if (Idade >= 18) {
    console.log("Maior de idade");
} else if (Idade >= 12 && Idade <= 17) {
    console.log("Adolescente");
} else { 
    console.log("Criança");
}

// OPERADOR TERNARIO
let tema = "dark";
let corFundo = "White" ;
if (tema === "dark") {
    corFundo = "preto" ;
} else {
    corFundo = "branco"
}

//CONDIÇÃO       SE VERDADEIRA      SENÃO
tema == "dark" ? corFundo = "Black" : corFundo = "White" ;

console.log(corFundo) ;


