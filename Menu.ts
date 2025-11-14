import readlinesync = require("readline-sync");
import { colors } from "./util/Colors";
import { LojaPet } from "./src/model/LojaPet";

export function main() {
    let opcao : number;


    while (true) {

        console.log(colors.bg.blue, colors.fg.green, 
              "*******************************************************");
        console.log("                                                     ");
        console.log("                  E-CÃO MERCE           ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - COMPRAR                    ");
        console.log("            2 - PROCURAR PRODUTOS              ");
        console.log("            3 - SAIR             ");
        console.log("            4 - CONHECA NOSSO CAOMERCIO   ");
        console.log("*****************************************************");
        console.log("                                                     ", colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");
        
        if (opcao == 4) {
            console.log(colors.fg.greenstrong, "\n VOLTE SEMPRE AO CAOMERCIO AU AU !");
          
            console.log(colors.reset, "");
            break;
        }
        switch (opcao){
            case 1:
                console.log("\n\n Comprar");
             

                break;
            case 2:
                console.log("Procurar Produtos");

                break;
            case 3:
                console.log("Sair")

                break;

            case 4:
                console.log("Conheca nosso Caomercio!")

                break;
        }
    }
}


main();