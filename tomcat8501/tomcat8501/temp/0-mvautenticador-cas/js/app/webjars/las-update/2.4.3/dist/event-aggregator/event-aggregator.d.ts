export interface IEventCallback {
    (data?: any): void;
}
export interface IEventSubscription {
    dispose(): void;
}
export declare type IEventType = number | string;
export interface IEventAggregator<T extends IEventType> {
    publish(event: T, data?: any): Promise<void>;
    subscribe(event: T, handler: IEventCallback): IEventSubscription;
    subscribeOnce(event: T, handler: IEventCallback): IEventSubscription;
}
export declare class EventAggregator<T extends IEventType> implements IEventAggregator<T> {
    private subscribers;
    constructor();
    publish(event: T, data?: any): Promise<void>;
    subscribe(event: T, handler: IEventCallback): IEventSubscription;
    subscribeOnce(event: T, handler: IEventCallback): IEventSubscription;
}
