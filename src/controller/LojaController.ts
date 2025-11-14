import { LojaPet } from "../model/LojaPet";
import { Racoes } from "../model/Racoes";
import { LojaRepository} from "../../repository/Lojarepository";

export class ContaController implements LojaRepository {

    private listaprodutos: Array<LojaPet> = [];

    constructor() {
        
        this.listaprodutos.push(new Racoes("João", "Ração Premium", "Golden", 1, 1, 10));
        this.listaprodutos.push(new Racoes("Maria", "Ração Básica", "Poodle", 1, 2, 5));
    }


    procurarPorNumero(numero: number): LojaPet | undefined {
        return this.listaprodutos.find(p => p.numero === numero);
    }

    
    procurarPorTipo(tipo: number): LojaPet[] {
        return this.listaprodutos.filter(p => p.tipo === tipo);
    }

   
    listarTodas(): void {
        for (let produto of this.listaprodutos) {
            produto.visualizar();
        }
    }

    
    comprar(numero: number, valor: number): void {
        const produto = this.procurarPorNumero(numero);
        if (!produto) {
            console.log("Produto não encontrado!");
            return;
        }
        produto.comprar(valor);
    }

   
    reporEstoque(numero: number, valor: number): void {
        const produto = this.procurarPorNumero(numero);
        if (!produto) {
            console.log("Produto não encontrado!");
            return;
        }
        produto.reporestoque(valor);
    }

    
    adicionarProduto(produto: LojaPet): void {
        this.listaprodutos.push(produto);
        console.log("Produto adicionado com sucesso!");
    }

    atualizarProduto(numero: number, clientes: string, produtos: string, cachorros: string, tipo: number, estoque: number): void {
        const produto = this.procurarPorNumero(numero);
        if (!produto) {
            console.log("Produto não encontrado!");
            return;
        }
        produto.clientes = clientes;
        produto.produtos = produtos;
        produto.cachorros = cachorros;
        produto.tipo = tipo;
        produto.estoque = estoque;
        console.log("Produto atualizado com sucesso!");
    }

    
    deletarProduto(numero: number): void {
        const index = this.listaprodutos.findIndex(p => p.numero === numero);
        if (index === -1) {
            console.log("Produto não encontrado!");
            return;
        }
        this.listaprodutos.splice(index, 1);
        console.log("Produto removido com sucesso!");
    }
}
