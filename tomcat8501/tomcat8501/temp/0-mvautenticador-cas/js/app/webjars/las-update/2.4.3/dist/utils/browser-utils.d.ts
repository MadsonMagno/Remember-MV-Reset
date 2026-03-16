export declare enum OperationalSystem {
    Windows = 0,
    MacOS = 1,
    UNIX = 2,
    Linux = 3,
    Unknown = 4,
}
export declare enum Browser {
    Opera = 0,
    Firefox = 1,
    Safari = 2,
    Chrome = 3,
    IE = 4,
    Edge = 5,
    Blink = 6,
    Unknown = 7,
}
/**
 * Classe estática que possui métodos utilitários que obtém dados do `Browser`
 */
export declare class BrowserUtils {
    /**
     * Obtém qual o sistema operacional que o browser está aberto
     *
     * @param {string} platform = navigator.platform
     *    Parâmetro `navigator.platform` fornecido pelo browser
     *
     * @return {OperationSystem} sistema operacional do usuário
     */
    static getOperationalSystem(platform?: string): OperationalSystem;
    /**
     * Abre uma url qualquer, em um iframe escondido
     *
     * @param  {string} url Endereço que será aberto no `iframe`
     * @return {HTMLIFrameElement}
     */
    static createIFrame(url: string): HTMLIFrameElement;
    /**
     * Obtém quem o browser que está aberto
     *
     * @return {Browser} browser aberto
     */
    static getBrowser(): Browser;
    static getPath(mod: string): string;
    static parsePath(module: string, path: string): string;
    static getExtension(os?: OperationalSystem): string;
    static encodeParams(params: {
        [key: string]: any;
    }): string;
    static isSupported(): boolean;
}
