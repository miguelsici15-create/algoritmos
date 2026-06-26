class Pessoa{
    nome: string;
    idade: number;

    constructor(nome: string, idade: number){
        this.nome=nome;
        this.idade=idade;
    }
    apresentar(): void {
        console.log(`Olá, meu none é ${this.nome} e tenho ${this.idade} anos.`);
    }
}

let pessoa1 = new Pessoa("João", 25);
pessoa1.apresentar();