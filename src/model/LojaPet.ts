export abstract class LojaPet {
    private _clientes: string;
    private _produtos: string;
    private _cachorros: string;
    private _tipo: number;
    private _numero: number;
    private _estoque: number;
 



    constructor(clientes: string, produtos: string, cachorros: string, tipo: number, numero: number, estoque: number) {
        this._clientes = clientes;
        this._produtos = produtos;
        this._cachorros = cachorros;
        this._tipo = tipo;
        this._numero = numero;
        this._estoque = estoque;
    }

    public get clientes() { return this._clientes; }
    public set clientes(value: string) { this._clientes = value; }

    public get produtos() { return this._produtos; }
    public set produtos(value: string) { this._produtos = value; }

    public get cachorros() { return this._cachorros; }
    public set cachorros(value: string) { this._cachorros = value; }

    public get tipo() { return this._tipo; }
    public set tipo(value: number) { this._tipo = value; }

    public get numero() { return this._numero; }
    public set numero(value: number) { this._numero = value; }

    public get estoque() { return this._estoque; }
    public set estoque(value: number) { this._estoque = value; }

   

    public comprar(quantidade: number): boolean {
        if (this._estoque < quantidade) {
            console.log("\nNão tem produto suficiente em estoque!");
            return false;
        }
        this._estoque -= quantidade;
        console.log(`Compra realizada! Estoque atual: ${this._estoque}`);
        return true;
    }

    public reporestoque(quantidade: number): void {
        this._estoque += quantidade;
        console.log(`Estoque reposto! Estoque atual: ${this._estoque}`);
    }

    public visualizar(): void {
        console.log("\n******************************");
        console.log(`Cliente: ${this._clientes}`);
        console.log(`Produto: ${this._produtos}`);
        console.log(`Cachorro: ${this._cachorros}`);
        console.log(`Número: ${this._numero}`);
        console.log(`Estoque: ${this._estoque}`);
        console.log("******************************\n");
    }
}
