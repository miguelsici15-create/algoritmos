let cont: number = 1;
let num1 : number;
let acum: number = 0;

num1 = 2;

while (cont <= 10){
    acum = cont * num1;
    console.log(`${num1} * ${cont} * ${acum}`);
    cont++;
} 