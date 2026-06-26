let cont: number = 0;
let acum: number = 0;

do{
    acum = acum + cont;
    cont = cont +2;
}while ( cont <= 500)

    console.log(`A soma dos valores pares de 0 a 500 é ${acum}`);