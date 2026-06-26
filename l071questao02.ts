let numero: number[] = [1 , 2, 3 , 4 , 5];
 let soma: number = 0;

for (let i: number = 0; i < numero.length; i++){
    soma += numero[i]
}
console.log(`Somatorio: ${soma}`);