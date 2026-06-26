let codigo: number;

console.log("menu de opções");
console.log("-Código - opção - ");
console.log("- 1  - incluir   - ");
console.log("- 2  - alterar   - ");
console.log("- 3  - excluir   - ");
console.log("- 4  - pesquisar - ");
console.log("- 5  - sair      - ");
console.log("Selecione o código da opção desejada");

//usuario insere o codigo desejado
codigo = 4;
switch ( codigo ) {
    case 1:
        console.log(" opção selecionada : 1 - incluir");
        break;
case 2:
        console.log(" opção selecionada : 2 - alterar");
        break;

        case 3:
        console.log(" opção selecionada : 3 - excluir");
        break;

        case 4:
        console.log(" opção selecionada : 4 - pesquisar");
        break;

        case 5:
        console.log(" opção selecionada : 5 - sair");
        break;

        default:
            console.log(" ERRO: opção selecionada invalida");
            break;
    }