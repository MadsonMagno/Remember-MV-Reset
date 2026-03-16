export { injectable, inject, Kernel } from 'inversify';
import { interfaces } from "inversify";
declare const context: interfaces.Kernel;
declare const Types: {
    UUID: string;
    HttpService: string;
    Orchestration: string;
    OrchestrationMethods: string;
    OrchestrationScanner: string;
    OrchestrationStarter: string;
    OrchestrationMetadata: string;
    Template: string;
    Storage: string;
    ServiceStarterFactory: string;
    I18N: string;
    Language: string;
};
export { context, Types };
