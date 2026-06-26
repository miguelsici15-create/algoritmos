let cont: number = 0;
let acum: number = 0;

while (cont <= 500){
    acum = acum + cont;
    cont = cont + 2;
}
console.log(`A soma dos valores pares de 0 a 500 é ${acum}`);