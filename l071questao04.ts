let mu: number [] = []
let lu: number [] = []

console.log("8 elementos")
 
mu.push (1);
mu.push (2);
mu.push (3);
mu.push (4);
mu.push (5);
mu.push (6);
mu.push (7);
mu.push (8);

for(let i: number = 0; i < mu.length; i++){
    lu[i] = mu[i] *3;
    console.log(lu[i]);
}