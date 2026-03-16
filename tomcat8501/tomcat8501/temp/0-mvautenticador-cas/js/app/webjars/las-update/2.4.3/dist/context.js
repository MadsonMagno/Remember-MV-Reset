define(["require", "exports", "inversify", "inversify"], function (require, exports, inversify_1, inversify_2) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.injectable = inversify_1.injectable;
    exports.inject = inversify_1.inject;
    exports.Kernel = inversify_1.Kernel;
    var context = new inversify_2.Kernel();
    exports.context = context;
    var Types = {
        UUID: 'UUID',
        HttpService: 'HttpService',
        Orchestration: 'Orchestration',
        OrchestrationMethods: 'OrchestrationMethodFactory',
        OrchestrationScanner: 'OrchestrationScanner',
        OrchestrationStarter: 'OrchestrationStarter',
        OrchestrationMetadata: 'OrchestrationMetadata',
        Template: 'Template',
        Storage: 'Storage',
        ServiceStarterFactory: 'ServiceStarterFactory',
        I18N: 'I18N',
        Language: 'Language',
    };
    exports.Types = Types;
});

//# sourceMappingURL=context.js.map
