let x: number = 10;

function teste ():void{
    let y: number = 5;
    let resultado = x + y;
    console.log(`Resultado: ${resultado}`);
}

function outroTeste(): number{
 let u: number = 20;
    let resultado: number = x + u;
    return resultado;
}

let resOutroteste: number = outroTeste();

function teste3Amissão(s: number): void{
console.log(`Argumento: ${s}`);
}

teste();
outroTeste();
teste3Amissão(resOutroteste);