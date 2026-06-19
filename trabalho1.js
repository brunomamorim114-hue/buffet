/*1. Quantidade mínima de convidados O buffet só aceita eventos com no mínimo
50 pessoas.  
Portanto:
• Se o número for menor que 50:
Exibir: Número insuficiente de convidados para contratar o buffet.

Caso contrário:
• Continuar o cálculo normalmente

2. Consumo por pessoa:
Cada convidado consome, em média:
• 300 gramas de carne 3 latas de refrigerante 1 doce

3. Margem de segurança:  
Para evitar falta de produtos:
• Acrescentar 6% a mais de carne  
• Acrescentar 9 latas extras de refrigerante (total)  
• Para doces: não há margem (1 por pessoa)

4. Classificação do evento (OBRIGATÓRIO)  
Após validar os dados, seu programa deve classificar o evento:
• Até 100 pessoas: Evento pequeno
• De 101 até 200: Evento médio  
• Acima de 200: Evento grande

Saída esperada

O programa deve exibir:

• Quantidade de carne (em kg)  
• Quantidade de refrigerantes (latas)  
• Quantidade de doces  
• Classificação do evento
Desenvolvimento adicional obrigatório:
Antes de programar, você deverá:  */
const prompt=require("prompt-sync") ( );

let quantidade_convidados= Number(prompt("digite a quantidades de convidados pra sua festa:"));
let quantidade_carne= ((quantidade_convidados*300)*1.06)/1000
let quantidade_refrigerante= (quantidade_convidados*3)+9;
let quantidade_doces=quantidade_convidados
let Classificacao;

if (quantidade_convidados <50){
    console.log("Quantidade insuficiente para contratar o buffet",quantidade_convidados,"pessoas")
} else{
    if(quantidade_convidados >=50 && quantidade_convidados<=100){
        Classificacao="evento pequeno"
    }
    else if (quantidade_convidados >=101 && quantidade_convidados <=200){
        Classificacao="evento medio"
    }
    else {
        Classificacao="evento grande"
    }

console.log("A classificação do evento é:",Classificacao)
console.log ("A quantidade de carne necessaria é:",quantidade_carne,"kg")
console.log("A quantidades de latas de refrigerante necessaria é",quantidade_refrigerante,)
console.log("A quantidade de doces necessaria é:",quantidade_doces)


}