import { IServiceInfo } from "../interfaces/service-info";
import { IServiceMetadata } from "../interfaces/service-metadata";
import { HttpService } from "../http/http-service";
export declare enum Methods {
    INFO = 0,
    START = 1,
    INSTALL = 2,
}
export declare class OrchestrationMethods {
    private readonly http;
    private readonly metadata;
    constructor(http: HttpService, metadata: IServiceMetadata);
    info(orchestration: IServiceInfo, service?: IServiceMetadata): Promise<IServiceInfo>;
    start(orchestration: IServiceInfo, service: IServiceMetadata): Promise<any>;
    install(orchestration: IServiceInfo, service: IServiceMetadata): Promise<IServiceInfo>;
    upload(orchestration: IServiceInfo, {release}: IServiceMetadata, blob: Blob): Promise<IServiceInfo>;
    download(): Promise<void>;
    getBlob(service: IServiceMetadata): Promise<Blob>;
    shutdown(info: IServiceInfo): Promise<void>;
}
