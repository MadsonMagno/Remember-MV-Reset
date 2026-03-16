import { IDisplay } from "las-update";
export interface IDisplayCallback {
    (): any;
}
export interface IScope {
    [key: string]: any;
}
export declare type CustomTypes = number | void | string;
export declare type Event<T extends CustomTypes> = T | 'close';
export declare class Display<T extends CustomTypes = void> implements IDisplay {
    element: HTMLElement;
    listeners: Map<Event<T>, IDisplayCallback[]>;
    constructor(template: string, scope?: IScope);
    private build(template, scope);
    private runSwitch(element, scope);
    private runIf(element, scope);
    on(e: Event<T>, callback: IDisplayCallback): void;
    close(): void;
    private fireEvent(e);
}
