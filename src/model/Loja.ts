export class Loja {

    private _clientes: string;
    private _produtos: string;
    private _cachorros: string;
    private _tipo: string;
    private _numero: number;
    private _estoque: number

    constructor(clientes: string, produtos: string, cachorros: string, tipo: string, numero: number, estoque: number) {
        this._clientes = clientes
        this._produtos = produtos
        this._cachorros = cachorros
        this._tipo = tipo
        this._numero = numero;
        this._estoque = estoque
    }

    public get clientes () {
        return this._clientes;
    }
    public set clientes(clientes: string ) {
        this._clientes = clientes
    }
    public get produtos () {
        return this._produtos;
    }
    public set produtos(clientes: string ) {
        this._clientes = clientes
    }
    public get cachorros () {
        return this._cachorros;
    }
    public set cachorros(clientes: string ) {
        this._clientes = clientes
    }
     public get tipo() {
        return this._tipo;
    }

    public set tipo(tipo: string) {
        this._tipo = tipo;
    }
    public get numero() {
        return this._numero;
    }

    public set numero(numero: number) {
        this._numero = numero;
    }
     public get estoque() {
        return this._estoque;
    }

    public set estoque(numero: number) {
        this._estoque = this.estoque;
    }
}