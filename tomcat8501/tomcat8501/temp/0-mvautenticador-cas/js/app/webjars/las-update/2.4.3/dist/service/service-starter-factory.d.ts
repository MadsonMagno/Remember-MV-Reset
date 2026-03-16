import { ServiceStarter } from "./service-starter";
import { IServiceMetadata } from "../interfaces/service-metadata";
import { Orchestration } from "../orchestration/orchestration";
export declare class ServiceStarterFactory {
    private readonly orchestration;
    constructor(orchestration: Orchestration);
    build(metadata: IServiceMetadata): ServiceStarter;
}
