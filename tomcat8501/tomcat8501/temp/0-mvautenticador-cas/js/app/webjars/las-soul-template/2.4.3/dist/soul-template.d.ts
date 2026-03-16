import { ITemplate, IWaitMethods, IAlertMethods, II18N } from 'las-update';
import { Display, IScope } from './display';
import './styles.css!';
export interface IDialogConfig {
    template: string;
    delay?: number;
    closeOn?: number;
}
export declare class SoulTemplate implements ITemplate {
    readonly element: HTMLElement;
    readonly wait: IWaitMethods;
    readonly alert: IAlertMethods;
    readonly translator: II18N;
    constructor(i18n: II18N);
    build<T extends number | void | string>({template, delay, closeOn}: IDialogConfig, scope?: IScope): Display<T>;
    private refreshSizes();
    private translate(element);
}
