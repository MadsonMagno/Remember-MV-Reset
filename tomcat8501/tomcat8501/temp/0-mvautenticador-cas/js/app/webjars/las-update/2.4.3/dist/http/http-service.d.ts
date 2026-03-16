import { IHttpConfiguration, IHttpBatch } from "./http-batch";
export interface IHttpService {
    readonly defaults: IHttpConfiguration;
    request(url: string, config?: IHttpConfiguration): IHttpBatch;
    get(url: string, config?: IHttpConfiguration): IHttpBatch;
    post(url: string, config?: IHttpConfiguration): IHttpBatch;
    delete(url: string, config?: IHttpConfiguration): IHttpBatch;
}
export declare class HttpService implements IHttpService {
    readonly defaults: IHttpConfiguration;
    request(url: string, config?: IHttpConfiguration): IHttpBatch;
    get(url: string, config?: IHttpConfiguration): IHttpBatch;
    post(url: string, config?: IHttpConfiguration): IHttpBatch;
    delete(url: string, config?: IHttpConfiguration): IHttpBatch;
}
