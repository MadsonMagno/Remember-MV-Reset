import { IHttpRequest } from './http-request';
export interface IHttpHeaders {
    [field: string]: string;
}
export interface IHttpConfiguration {
    params?: {
        [key: string]: string | number;
    };
    method?: string;
    headers?: IHttpHeaders;
    timeout?: number;
    responseType?: string;
    withCredentials?: boolean;
}
export interface IHttpBatch {
    /**
     * @param data {string}
     * Dados que serão enviados ao servidor
     */
    send(data?: string | FormData): Promise<XMLHttpRequest>;
}
export declare class HttpBatch implements IHttpBatch {
    private httpRequest;
    private headers;
    readonly url: string;
    readonly method: string;
    constructor(url: string, configuration?: IHttpConfiguration);
    send(data?: string | FormData): Promise<IHttpRequest>;
    protected makeRequest(method: string, url: string): IHttpRequest;
    protected setHeaders(headers: IHttpHeaders): void;
}
