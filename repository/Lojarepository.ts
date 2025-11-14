import { LojaPet } from "../src/model/LojaPet";

export interface LojaRepository {
    procurarPorNumero(numero: number): LojaPet | undefined;
    listarTodas(): void;
    comprar(numero: number, valor: number): void;
    reporEstoque(numero: number, valor: number): void;
}
