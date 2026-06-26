let aluno: {nome: string; idade: number; ativo: boolean } = {
    nome: "miguel",
    idade: 18,
    ativo: true
};

console.log(aluno);
console.log(`O nome do aluno é ${aluno.nome} e sua idade é ${aluno.idade}`);
if (aluno.ativo === true){
    console.log(`nome: ${aluno.nome} - situação: matriculado`);
}else{
    console.log(`Nome: ${aluno.nome} - situação: inativo`);
}