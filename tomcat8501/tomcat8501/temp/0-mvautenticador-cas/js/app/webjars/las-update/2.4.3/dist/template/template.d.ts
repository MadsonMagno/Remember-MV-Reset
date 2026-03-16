import { UserChoice } from "./user-choice";
import { IServiceMetadata } from "../interfaces/service-metadata";
import { Err } from '../error/error';
export declare enum DisplayType {
    INFO = 0,
    ERROR = 1,
    SUCCESS = 2,
    LOADING = 3,
}
export interface IDisplayConfig {
    closeOn?: number;
    closable?: boolean;
    delay?: number;
    message?: string;
    type?: DisplayType;
}
export interface IDisplay {
    close(): void;
}
export interface IAlertMethods {
    /**
     * Exibe uma tela de aguarde durante o processo de pesquisa do las
     * @param {number} debounce Tempo que tela irá esperar, antes de abrir.
     * @return {Display}
     */
    searching(debounce?: number): IDisplay;
    /**
     * Exibe uma tela de aguarde durante o processo de atualização do las-update
     * @param {number} debounce Tempo que tela irá esperar, antes de abrir.
     * @return {Display}
     */
    updating(debounce?: number): IDisplay;
    /**
     * Exibe uma tela de aguarde durante o processo de instalação de algum módulo
     * @param {number} debounce Tempo que tela irá esperar, antes de abrir.
     * @return {Display}
     */
    installing(service: IServiceMetadata): IDisplay;
    /**
     * Exibe uma tela de aguarde durante o processo de startup de algum módulo
     * @param {number} debounce Tempo que tela irá esperar, antes de abrir.
     * @return {Display}
     */
    starting(service: IServiceMetadata): IDisplay;
    /**
     * Exibe uma tela de aguarde
     * @param {IDisplayConfig} config Configurações do display
     * @return {IDisplay}
     */
    show(config: IDisplayConfig): IDisplay;
    /**
     * Exibe uma tela de erro
     * @param {string} message Mensagem que será exibida
     */
    error(message: string | Error | Err): IDisplay;
    /**
     * Exibe uma tela de sucesso
     * @param {string} message Mensagem que será exibida
     */
    success(message: string): IDisplay;
}
/**
 * Agrupa todos os métodos assincronos do `Reporter`, onde alguma interação com o
 * usuário é necessária
 */
export interface IWaitMethods {
    /**
     * Exibe uma tela informando o usuário que o {las} não foi encontrado e pergunta
     * qual ação o sistema deve tomar.
     *
     * @return {Promise<NotFoundButtons>} Retona qual ação o sistema deve tomar
     */
    userChoice(): Promise<UserChoice>;
    /**
     * Exibe uma tela pedindo pro usuário confirmar que o las foi instalado em sua
     * máquina
     *
     * @return {Promise<NotFoundButtons>} Resolve quando o usuário confimar
     */
    userInstall(): Promise<void>;
}
/**
 * @example
 *  import {las} from "las-update";
 *
 *  let reporter = las.reporter;
 *  let searching = reporter.alert.searching();
 *
 *  setTimeout(() => {
 *    searching.close();
 *    reporter.wait.notFound()
 *      .then(() => {...})
 *      .catch(() => {
 *       // Devido a algum motivo, outra janela foi aberta
 *     });
 *   }, 1000);
 */
export interface ITemplate {
    wait: IWaitMethods;
    alert: IAlertMethods;
}
