/**
 * Classe estática que obtém métodos utilitários relacionados à `uuid`
 */
export declare class UUIDUtils {
    static readonly REGEXP: RegExp;
    /**
     * Cria um novo `uuid` randômico
     *
     * @return {string}
     *    Retorna um novo `uuid`
     */
    static generate(): string;
    /**
     * Verifica a `string` corresponde à um `uuid`
     *
     * @param {string} uuid
     *    String a ser testada
     *
     * @return {boolean}
     *    Retorna `true` caso a string seja um `uuid`
     */
    static test(uuid: string): boolean;
}
