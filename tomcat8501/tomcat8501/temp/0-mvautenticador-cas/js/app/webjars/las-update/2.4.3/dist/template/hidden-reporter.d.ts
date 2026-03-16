import { UserChoice } from "./user-choice";
import { ITemplate, IDisplay, IDisplayConfig } from "./template";
export declare class HiddenDisplay implements IDisplay {
    close(): void;
}
export declare class HiddenReporter implements ITemplate {
    wait: {
        userChoice(): Promise<UserChoice>;
        userInstall(): Promise<void>;
    };
    alert: {
        searching(): IDisplay;
        updating(): IDisplay;
        installing(): IDisplay;
        starting(): IDisplay;
        error(_: string): IDisplay;
        success(_: string): IDisplay;
        show(_: IDisplayConfig): IDisplay;
    };
}
