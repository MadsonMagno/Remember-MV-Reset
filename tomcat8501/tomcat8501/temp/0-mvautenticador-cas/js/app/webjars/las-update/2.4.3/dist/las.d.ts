import { interfaces } from "inversify";
import { ITemplate } from "./template/template";
import { IService } from "./service/service";
import { II18N } from "./i18n/i18n";
import { LasConfigurationSyntax } from './las-configuration';
export * from './interfaces/index';
export * from './service/index';
export * from './http/index';
export * from './template/index';
export * from './utils/browser-utils';
export * from './i18n/i18n';
export * from './error/error';
export * from './context';
export * from './las';
/**
 * Classe responsável por construir os demais serviços
 *
 * @example
 *
 *  import {las} from "las-update";
 *  import {Printer} from "las-printer";
 *
 *  las
 *    .configure(configuration => {
 *      configuration
 *        .withServices(Printer);
 *    })
 *
 *  las.get(Printer).print(...)
 *    .then(response => las.reporter.info(response))
 *    .catch(err => las.reporter.error(err));
 */
export declare class Las {
    context: interfaces.Kernel;
    hostname: string;
    private _configured;
    private _autoStartServices;
    constructor(context: interfaces.Kernel);
    configure(method: (configure: LasConfigurationSyntax) => any): this;
    $i18n: II18N;
    readonly i18n: II18N;
    $hostname: Promise<string>;
    getHostname(): Promise<string>;
    register<T extends IService>(service: interfaces.Newable<T>): void;
    get<T extends IService>(service: interfaces.Newable<T>): T;
    readonly reporter: ITemplate;
    start(): Promise<void>;
    private afterConfigure<T>(callback);
}
/**
 * core:started // Quanto o ${las} está pronto para uso
 * core:ready // Quanto todos os módulos estão prontos
 *
 * core:module-started:${module}
 * core:module-installed:${module}
 * core:error
 *
 * printer:before-print
 * printer:printed
 */
export declare const las: Las;
