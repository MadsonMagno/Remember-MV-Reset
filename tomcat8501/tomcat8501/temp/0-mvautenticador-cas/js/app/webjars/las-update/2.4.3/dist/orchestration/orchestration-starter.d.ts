import { IServiceInfo } from "../interfaces/service-info";
import { IServiceMetadata } from "../interfaces/service-metadata";
import { ITemplate } from "../template/template";
import { OrchestrationScanner } from './orchestration-scanner';
import { OrchestrationMethods } from './orchestration-methods';
/**
 * Algum motivo obscuro impede que o código funcione com mais de uma repetição.
 */
export declare const MAX_UPDATE_RETRY_TIMES = 1;
export declare class OrchestrationStarter {
    private readonly reporter;
    private readonly scanner;
    private readonly methods;
    private readonly metadata;
    constructor(reporter: ITemplate, scanner: OrchestrationScanner, methods: OrchestrationMethods, metadata: IServiceMetadata);
    private cache;
    start(): Promise<IServiceInfo>;
    restart(): Promise<IServiceInfo>;
    private scan(retryTimes?);
    private update(info);
    private userChoice();
    private download();
}
