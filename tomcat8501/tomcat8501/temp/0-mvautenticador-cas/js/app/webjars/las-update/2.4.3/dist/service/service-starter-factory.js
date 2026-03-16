define(["require", "exports", "tslib", "../context", "./service-starter", "../orchestration/orchestration"], function (require, exports, tslib_1, context_1, service_starter_1, orchestration_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var ServiceStarterFactory = /** @class */ (function () {
        function ServiceStarterFactory(orchestration) {
            this.orchestration = orchestration;
        }
        ServiceStarterFactory.prototype.build = function (metadata) {
            return new service_starter_1.ServiceStarter(metadata, this.orchestration);
        };
        ServiceStarterFactory = tslib_1.__decorate([
            context_1.injectable(),
            tslib_1.__param(0, context_1.inject(context_1.Types.Orchestration)),
            tslib_1.__metadata("design:paramtypes", [orchestration_1.Orchestration])
        ], ServiceStarterFactory);
        return ServiceStarterFactory;
    }());
    exports.ServiceStarterFactory = ServiceStarterFactory;
});

//# sourceMappingURL=service-starter-factory.js.map
