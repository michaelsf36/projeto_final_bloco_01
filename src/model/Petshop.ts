import { LojaPet } from "./LojaPet";

class PetShop extends LojaPet{
    constructor(clientes: string, produtos: string, cachorros: string, tipo: number, numero: number, estoque: number) {
        super(clientes, produtos, cachorros, tipo, numero, estoque);
    }

    public mostrarMenu(): void {
        this.visualizar();
    }
    visualizar() {
        throw new Error("Method not implemented.");
    }
}