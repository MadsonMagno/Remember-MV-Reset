export interface IStorage {
    set(key: string, value: any): this;
    get(key: string): any;
    delete(key: string): this;
}
/**
 * Classe utilizada para armazenar valores em cookie
 */
export declare class CookieStorage implements IStorage {
    static instance: CookieStorage;
    /**
     * Armazena, em cookie, o `value` em cookie com a chave representada por `key`
     *
     * @param {string} key
     *    Chave em que o `value` será armazenado
     *
     * @param {any} value
     *    Valor que será armazenado em cookie
     *
     * @return {this}
     */
    set(key: string, value: any): this;
    /**
     * Obtém um valor previamente armazenado
     *
     * @param {string} key
     *    Chave em que o valor foi armazenado
     *
     * @return {any}
     *    Valor obtido do cookie
     */
    get(key: string): any;
    /**
     * Remove, do cookie, o valor representado pela chave informada
     *
     * @param {string} key
     *    Chave em que o valor foi armazenado
     *
     * @return {this}
     */
    delete(key: string): this;
    /**
     * Como a classe segue o padrão de projeto `Singleton` este método deve ser
     * utilizado para obter uma instância da classe
     */
    static getInstance(): CookieStorage;
}
