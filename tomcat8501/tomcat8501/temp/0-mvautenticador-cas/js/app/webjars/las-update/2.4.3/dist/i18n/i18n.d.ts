export interface I18NResource {
    [key: string]: string;
}
export interface I18NResources {
    [lng: string]: I18NResource;
}
export interface II18N {
    t(key: string, context?: any): string;
    addResources(resources: I18NResources): this;
    addResources(lang: I18NLanguage, resource: I18NResource): this;
    on(event: 'loaded', callback: (...args: any[]) => void): this;
}
export declare type I18NLanguage = 'pt-BR' | 'es';
export declare class I18N {
    lng: I18NLanguage;
    static avaliable: I18NLanguage[];
    private i18n;
    constructor(lng: I18NLanguage);
    t(key: string, context?: Object): string;
    addResources(lang: I18NLanguage | I18NResources, resource?: I18NResource): this;
    static parseResource(resource: I18NResource): I18NResource;
    on(event: 'loaded', callback: (...args: any[]) => void): this;
}
