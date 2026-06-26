class Carro{
    marca: string;
    modelo: string;
    ano: number
    
    constructor(marca: string, modelo: string, ano: number ){
this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }
        Brian(): void {
            console.log(`A marca do carro é ${this.marca}`);
            console.log(`O modelo do carro é ${this.modelo}`);
            console.log(`O ano em que o carro foi lançado foi ${this.ano}`);
        }
    
}

let produto = new Carro ("SKYLINE GT-R34", "Nissan Syline", 1957);
produto.Brian();