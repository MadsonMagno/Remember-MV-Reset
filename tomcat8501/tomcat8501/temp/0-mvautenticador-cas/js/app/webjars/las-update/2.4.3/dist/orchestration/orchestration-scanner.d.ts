import { IServiceInfo } from '../interfaces/service-info';
import { IServiceMetadata } from '../interfaces/service-metadata';
import { IStorage } from "../storage/cookie-storage";
import { OrchestrationMethods } from "./orchestration-methods";
export declare class OrchestrationScanner {
    private readonly methods;
    private readonly storage;
    private readonly uuid;
    private readonly scanner;
    private readonly releaseRegexp;
    readonly configuration: {
        start: number;
        end: number;
        step: number;
        scanTimes: number;
        delay: number;
    };
    constructor(methods: OrchestrationMethods, storage: IStorage, uuid: string, {release}: IServiceMetadata);
    stored(): Promise<IServiceInfo>;
    getHost(port: number): string;
    scan(): Promise<IServiceInfo>;
    scanTimes(times: number, current?: number): Promise<IServiceInfo>;
    check(port: number): Promise<IServiceInfo>;
    scanOnce(): Promise<IServiceInfo>;
    info(href: string): Promise<IServiceInfo>;
    /**
     * Gera um novo `uuid` e utiliza-o para abrir uma nova instância do mv-update
     * @return {Promise<string>} Retorna o `uuid` criado
     */
    open(): void;
    makeCustomUri(data: {
        version: string;
        id: string;
    }): string;
}
