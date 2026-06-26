// sprint 2 - aula 14 - material 07 - pag 9

//instanciando (criando) um objeto

let aluno: {nome: string; idade: number; ativo: boolean } = {
    nome: "João",
    idade: 20,
    ativo: false
}; 

console.log(aluno);
console.log( `O nome do aluno é ${aluno.nome}`);
console.log(`Nome: ${aluno.nome} - idade: ${aluno.idade}`);

if (aluno.ativo === true ) {
    console.log(`Nome: ${aluno.nome} - situação: ativo`);
}else{
    console.log(`Nome: ${aluno.nome} - situação: inativo`);
}

//alterando um valor do objeto
aluno.idade=23;

console.log(aluno);

