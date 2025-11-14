import readlineSync from "readline-sync";
import { colors } from "./util/Colors";
import { ContaController } from "./src/controller/LojaController";
import { Racoes } from "./src/model/Racoes";

export function main() {
    const clientes = new ContaController();
    let opcao: number;

    while (true) {
        console.log(colors.bg.blue, colors.fg.green, 
            "*****************************************************");
        console.log("                  E-CÃO MERCE");
        console.log("*****************************************************");
        console.log("            1 - Comprar");
        console.log("            2 - Procurar Rações");
        console.log("            3 - Cadastrar Produto");
        console.log("            4 - Atualizar Produto");
        console.log("            5 - Deletar Produto");
        console.log("            6 - Listar todos os Produtos");
        console.log("            7 - Conheça nosso Cãomercio");
        console.log("            8 - Sair");
        console.log("*****************************************************", colors.reset);

        opcao = readlineSync.questionInt("Entre com a opcao desejada: ");

        switch (opcao) {
            case 1:
                console.log("\n=== Comprar ===");
                clientes.listarTodas();
                const numeroCompra = readlineSync.questionInt("Digite o numero do cliente: ");
                const quantidade = readlineSync.questionInt("Digite a quantidade: ");
                clientes.comprar(numeroCompra, quantidade);
                break;

            case 2:
                console.log("\n=== Procurar Rações ===");
                console.log("Escolha o tipo de ração:");
                console.log("1 - Filhote (Monelo)");
                console.log("2 - Adulto (Golden)");
                const tipoEscolhido = readlineSync.questionInt("Digite o numero do tipo: ");

                const resultados = clientes.procurarPorTipo(tipoEscolhido);
                if (resultados.length === 0) {
                    console.log("Nenhuma ração encontrada para esse tipo!");
                } else {
                    console.log("\nRações encontradas:");
                    resultados.forEach(produto => produto.visualizar());
                }
                readlineSync.question("\nPressione Enter para voltar ao menu...");
                break;

            case 3:
                console.log("\n=== Cadastrar Produto ===");
                const numNovo = readlineSync.questionInt("Numero do produto: ");

                const clienteNovo = readlineSync.question("Nome do cliente: ");

                const produtoNovo = readlineSync.question("Nome da racao: ");

                const cachorroNovo = readlineSync.question("Raca do cachorro: ");

                const tipoNovo = readlineSync.questionInt("Tipo (1-Filhote, 2-Adulto): ");

                const estoqueNovo = readlineSync.questionInt("Quantidade em estoque: ");

                clientes.adicionarProduto(new Racoes(clienteNovo, produtoNovo, cachorroNovo, tipoNovo,
                     numNovo, estoqueNovo));

                readlineSync.question("\nPressione Enter para voltar ao menu...");
                break;

            case 4:
                console.log("\n=== Atualizar Produto ===");

                const numAtual = readlineSync.questionInt("Numero do produto a atualizar: ");

                const clienteAtual = readlineSync.question("Novo nome do cliente: ");

                const produtoAtual = readlineSync.question("Novo nome da racao: ");

                const cachorroAtual = readlineSync.question("Nova raça do cachorro: ");

                const tipoAtual = readlineSync.questionInt("Novo tipo (1-Filhote, 2-Adulto): ");

                const estoqueAtual = readlineSync.questionInt("Nova quantidade em estoque: ");

                clientes.atualizarProduto(numAtual, clienteAtual, produtoAtual, cachorroAtual,
                     tipoAtual, estoqueAtual);

                readlineSync.question("\nPressione Enter para voltar ao menu...");
                break;

            case 5:
                console.log("\n=== Deletar Produto ===");
                const numDel = readlineSync.questionInt("Numero do produto a deletar: ");
                clientes.deletarProduto(numDel);
                readlineSync.question("\nPressione Enter para voltar ao menu...");
                break;

            case 6:
                console.log("\n=== Lista de Todos os Produtos ===");
                clientes.listarTodas();
                readlineSync.question("\nPressione Enter para voltar ao menu...");
                break;

            case 7:
                console.log("\n=== História da Empresa ===");
                console.log("Bem-vindo ao E-CÃO MERCE! Nossa empresa nasceu do amor pelos cães,");
                console.log("oferecendo rações de qualidade para filhotes e adultos. Nossa missão");
                console.log("é cuidar dos peludos com carinho e dedicação.");
                readlineSync.question("\nPressione Enter para voltar ao menu...");
                break;

            case 8:
                console.log("Saindo...");
                return;

            default:
                console.log("Opção inválida!");
        }
    }
}

main();
