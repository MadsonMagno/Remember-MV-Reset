import { IServiceMetadata } from "../interfaces/service-metadata";
import { IServiceInfo } from "../interfaces/service-info";
import { OrchestrationStarter } from "./orchestration-starter";
import { OrchestrationMethods } from "./orchestration-methods";
import { ITemplate } from "../template/template";
export declare class Orchestration {
    private readonly starter;
    private readonly methods;
    private readonly reporter;
    constructor(starter: OrchestrationStarter, methods: OrchestrationMethods, reporter: ITemplate);
    private afterStart<T>(method);
    private alert<T>(type, service, method);
    info(service: IServiceMetadata): Promise<IServiceInfo>;
    start(service: IServiceMetadata): Promise<IServiceInfo>;
    install(service: IServiceMetadata): Promise<IServiceInfo>;
}
