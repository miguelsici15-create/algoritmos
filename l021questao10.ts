let goias: number = 10;
let prestação: number;
let valor: number = 3;
let taxa: number = 100;
let tempo: number = 5;

prestação = valor + (valor * (taxa/ 100) * tempo);

console.log(`O valor da prestação é ${prestação}`);