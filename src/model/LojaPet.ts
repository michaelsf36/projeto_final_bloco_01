export abstract class LojaPet {

    private _clientes: string;
    private _produtos: string;
    private _cachorros: string;
    private _tipo: number;
    private _numero: number;
    private _estoque: number

    constructor(clientes: string, produtos: string, cachorros: string, tipo: number, numero: number, estoque: number) {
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

    public set tipo(tipo: number) {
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
     public comprar(quantidade: number): boolean {

        if (this._estoque < quantidade) {
            console.log("\n Não tem Produto");
            return false;
        }

        this._estoque = this._estoque - quantidade;
        return true;
    }
    public reporestoque(quantidade: number): void {
        this._estoque= this._estoque +quantidade;
    }

    
      public visualizar(): void {

        let tipo: string = "";

        switch (this._tipo) {
            case 1:
                tipo = "clientes";
                break;
            case 2:
                tipo = "produtos";
                break;
        }
    

        console.log("\n\n*****************************************************");
        console.log("*****************************************************");
        console.log("Tipo de Ração: " + this._clientes);
        console.log("Produtos: " + this._produtos);
        console.log("Estoque: " + this._estoque.toFixed(2));
    
    }
    

}
