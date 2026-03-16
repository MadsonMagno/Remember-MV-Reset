import { IServiceInfo } from "../interfaces/service-info";
import { IServiceMetadata } from "../interfaces/service-metadata";
import { HttpService } from "../http/http-service";
import { ServiceStarterFactory } from "./service-starter-factory";
import { ITemplate } from '../template/template';
import { ServiceStarter } from "./service-starter";
export interface IService {
    metadata(): IServiceMetadata;
    starter: ServiceStarter;
}
export declare abstract class AbstractService implements IService {
    protected readonly http: HttpService;
    protected readonly reporter: ITemplate;
    starter: ServiceStarter;
    abstract metadata(): IServiceMetadata;
    constructor(factory: ServiceStarterFactory, httpService: HttpService, reporter: ITemplate);
    info(): Promise<IServiceInfo>;
    protected run<T>(callback: (info: IServiceInfo) => Promise<T>): Promise<T>;
}
