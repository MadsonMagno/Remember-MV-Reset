import { interfaces } from "inversify";
import { ITemplate } from "./template/template";
import { IService } from "./service/service";
import { I18NLanguage } from './i18n/i18n';
export declare type I18NLanguageFactory = () => I18NLanguage;
export declare class LasConfigurationSyntax {
    autoStartServices: boolean;
    services: interfaces.Newable<IService>[];
    reporter: interfaces.Newable<ITemplate>;
    language: string;
    uuid: string;
    withAutoStartServices(autoStartSerivices: boolean): this;
    withServices(...services: interfaces.Newable<IService>[]): this;
    withTemplate(reporter: interfaces.Newable<ITemplate>): this;
    withLanguage(language: I18NLanguage | I18NLanguageFactory): this;
    withUUIDFactory(factory: () => string): this;
    withDefaults(): this;
    private getLanguage();
    private getUUID();
}
