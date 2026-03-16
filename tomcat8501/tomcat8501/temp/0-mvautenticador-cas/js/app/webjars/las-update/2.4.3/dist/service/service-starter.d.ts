import { Orchestration } from "../orchestration/orchestration";
import { IServiceInfo } from "../interfaces/service-info";
import { IServiceMetadata } from "../interfaces/service-metadata";
/**
 * Classe reponstável por inicializar um serviço na máquina do cliente
 */
export declare class ServiceStarter {
    private readonly metadata;
    private readonly orchestration;
    private _install;
    /**
     * @param {ServiceMetadata} metadata Dados básicos do serviço
     * @param {Orchestration} orchestration Serviço responsável por orquestrar todos os demais
     */
    constructor(metadata: IServiceMetadata, orchestration: Orchestration);
    info(): Promise<IServiceInfo>;
    /**
     * Instala o serviço, mas não o inicializa
     * @return {Promise<ServiceInfo>} Retorna o estado do serviço após a instalação
     */
    install(): Promise<IServiceInfo>;
    /**
     * Método responável por startar um serviço independente do seu estado atual.
     * @return {ServiceInfo} Retorna o estado do serviço após a instalação
     */
    start(): Promise<IServiceInfo>;
}
