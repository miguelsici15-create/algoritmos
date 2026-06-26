class Produto{
    nome: string;
    preco: number;

    constructor(nome: string, preco: number) {
        this.nome = nome;
        this.preco = preco;
    }

    aplicaDesconto(): number{
        return this.preco *0.9 //10% de desconto
    }

    exibirInfo(): void {
        console.log(`${this.nome}: ${this.preco}`);
        console.log(`Com desconto: ${this.aplicaDesconto()}`);
    }
}

let produto = new Produto("Notebook", 3000);
produto.exibirInfo();