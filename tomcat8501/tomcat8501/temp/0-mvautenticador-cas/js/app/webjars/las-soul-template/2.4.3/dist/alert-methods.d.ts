import { IHttpRequest, IAlertMethods, IDisplay, IDisplayConfig, IServiceMetadata, II18N, Err } from 'las-update';
import { SoulTemplate } from './soul-template';
export declare class AlertMethods implements IAlertMethods {
    private readonly template;
    private readonly i18n;
    constructor(template: SoulTemplate, i18n: II18N);
    private icon(t);
    show(config: IDisplayConfig): IDisplay;
    error(message: string | IHttpRequest | Error | Err): IDisplay;
    success(message: string): IDisplay;
    installing(service: IServiceMetadata): IDisplay;
    starting(service: IServiceMetadata): IDisplay;
    updating(delay?: number): IDisplay;
    searching(delay?: number): IDisplay;
    showBematechError(delay?: number): IDisplay;
}
