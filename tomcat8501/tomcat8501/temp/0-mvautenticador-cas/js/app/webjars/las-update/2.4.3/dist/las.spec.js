define(["require", "exports", "tslib", "./las", "./service/service", "./http/http-service", "./context", "./service/service-starter-factory"], function (require, exports, tslib_1, las_1, service_1, http_service_1, context_1, service_starter_factory_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var MyService = /** @class */ (function (_super) {
        tslib_1.__extends(MyService, _super);
        function MyService(factory, http, reporter) {
            return _super.call(this, factory, http, reporter) || this;
        }
        MyService.prototype.metadata = function () {
            return {
                name: 'my-service',
                release: 'my-service-2.0.0'
            };
        };
        MyService = tslib_1.__decorate([
            context_1.injectable(),
            tslib_1.__param(0, context_1.inject(context_1.Types.ServiceStarterFactory)),
            tslib_1.__param(1, context_1.inject(context_1.Types.HttpService)),
            tslib_1.__param(2, context_1.inject(context_1.Types.Template)),
            tslib_1.__metadata("design:paramtypes", [service_starter_factory_1.ServiceStarterFactory,
                http_service_1.HttpService, Object])
        ], MyService);
        return MyService;
    }(service_1.AbstractService));
    describe('Las', function () {
        var kernel;
        var las;
        beforeEach(function () {
            kernel = new context_1.Kernel();
            las = new las_1.Las(kernel).configure(function (config) {
                return config
                    .withDefaults()
                    .withAutoStartServices(false)
                    .withServices(MyService);
            });
        });
        it('espera-se que retorne uma instância do serviço', function () {
            var service = las.get(MyService);
            expect(service instanceof MyService).toBeTruthy();
        });
    });
});

//# sourceMappingURL=las.spec.js.map
