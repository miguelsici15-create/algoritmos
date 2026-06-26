let numero: number[] = [1 , 3, 9 , 1 , 7];
 let soma: number = 0;

for (let i: number = 0; i < numero.length; i++){
    soma += numero[i]
}
console.log(`Somatorio: ${soma}`);