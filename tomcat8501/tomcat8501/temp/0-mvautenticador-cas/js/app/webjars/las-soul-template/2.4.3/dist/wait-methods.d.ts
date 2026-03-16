import { IWaitMethods, UserChoice } from 'las-update';
import { SoulTemplate } from './soul-template';
export declare class WaitMethods implements IWaitMethods {
    private readonly template;
    constructor(template: SoulTemplate);
    userChoice(): Promise<UserChoice>;
    userInstall(): Promise<void>;
}
