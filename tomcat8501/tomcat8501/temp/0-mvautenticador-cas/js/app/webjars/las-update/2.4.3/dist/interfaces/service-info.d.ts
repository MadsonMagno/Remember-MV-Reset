export interface IServiceLinks {
    self: {
        href: string;
    };
}
export interface IOperationalSystem {
    arch: string;
    name: string;
    version: string;
}
export declare type ServiceStatus = 'STARTED' | 'STOPED' | 'UNKNOWN';
/**
 * Interface da resposta da api
 */
export interface IServiceInfo {
    /**
     * @property {string} uuid
     *    Token necessário para acessar os métodos da api, deve ser enviado no
     *    cabeçalho `Authorization` do request seguindo o padrão `TOKEN ${uuid}`
     */
    token?: string;
    /**
     * @property {string} hostname
     *    Nome da maquina
     */
    hostname?: string;
    /**
     * @property {ServiceStatus} status
     *    Status que o serviço se encontra nesto instante da respsta da api
     */
    status?: ServiceStatus;
    /**
     * @property {string} release
     *    Release do serviço, segue o padrão `${name}-${version}`
     */
    release?: string;
    /**
     * @type {[type]}
     */
    os?: IOperationalSystem;
    /**
     * @property {ServiceLinks} _links
     *    Links para os demais métodos da api
     */
    _links?: IServiceLinks;
}
