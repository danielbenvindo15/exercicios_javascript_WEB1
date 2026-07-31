let nota1 = 0
let nota2 = 5
let nota3 = 10

let media = (nota1 + nota2 + nota3) / 3;

let aprovado = (media >= 6 ? "Aprovado." : media >= 4 && media <= 5.9 ? "Em recuperação." : "Reprovado.")

console.log(aprovado)