let a: number [][] = [
    [1,2,3],
    [4,5,6],
    [7,8,9],
    [10,11,12],
];
let soma: number =0;

for(let i: number = 0; i < 4; i++){
    for(let j: number = 0; j < 3; j++){
        soma += a[i][j]
        console.log (a[i][j]);
    }
    console.log()
}

console.log(`soma ${soma}`);