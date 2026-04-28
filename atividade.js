const readline = require("readline-sync")

let nomeDoFuncionario = readline.question('Nome completo do usuario: ')

let cargoDoFuncionario = readline.question('Cargo do usuario: ')

let salárioBase = readline.question('Salário do usuario: ')

let resultadoAlcancadoNoPeriodo = readline.questionFloat('Quanto voce consegui no mes: ')

let metaMensal = 10000

let calculoDoDesempenho =(resultadoAlcancadoNoPeriodo / metaMensal) * 100


if (resultadoAlcancadoNoPeriodo >= metaMensal){
    console.log(`Parabéns! voce atingiu a meta`)
    console.log(`Seu percentual foi ${calculoDoDesempenho}%`)

} else {
    console.log(`Voce não conseguiu bater a meta`)
    console.log(`Voce só conseguiu ${calculoDoDesempenho}% da meta`)
    console.log(`falta ${100 - calculoDoDesempenho}%`)
} 

let insuficiente = 70
let satisfatorio = 70
let excelente = 100

if (calculoDoDesempenho < insuficiente){
    console.log('Insulficinte abaixo de 70%')
} else if(calculoDoDesempenho < 100){
    console.log('Satisfatorio acima de 70% mas abaixo de 99%')
    console.log(`Seu salario final é: ${salárioBase * 1.05}`)
} else {(calculoDoDesempenho >= excelente)
    console.log('Excelente')
    console.log(`Seu salario final é: ${salárioBase * 1.10}`)
}

