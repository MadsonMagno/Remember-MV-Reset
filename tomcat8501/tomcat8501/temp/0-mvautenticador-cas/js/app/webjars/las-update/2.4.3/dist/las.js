define(["require", "exports", "tslib", "./http/http-service", "./context", "./service/service-starter-factory", "./orchestration/orchestration", "./orchestration/orchestration-starter", "./storage/cookie-storage", "./orchestration/orchestration-methods", "./i18n/i18n", "./las-configuration", "./orchestration/orchestration-scanner", "./metadata", "./service/index", "./http/index", "./template/index", "./utils/browser-utils", "./i18n/i18n", "./error/error", "./context", "./las"], function (require, exports, tslib_1, http_service_1, context_1, service_starter_factory_1, orchestration_1, orchestration_starter_1, cookie_storage_1, orchestration_methods_1, i18n_1, las_configuration_1, orchestration_scanner_1, OrchestrationMetadata, index_1, index_2, index_3, browser_utils_1, i18n_2, error_1, context_2, las_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    tslib_1.__exportStar(index_1, exports);
    tslib_1.__exportStar(index_2, exports);
    tslib_1.__exportStar(index_3, exports);
    tslib_1.__exportStar(browser_utils_1, exports);
    tslib_1.__exportStar(i18n_2, exports);
    tslib_1.__exportStar(error_1, exports);
    tslib_1.__exportStar(context_2, exports);
    tslib_1.__exportStar(las_1, exports);
    /**
     * Classe responsável por construir os demais serviços
     *
     * @example
     *
     *  import {las} from "las-update";
     *  import {Printer} from "las-printer";
     *
     *  las
     *    .configure(configuration => {
     *      configuration
     *        .withServices(Printer);
     *    })
     *
     *  las.get(Printer).print(...)
     *    .then(response => las.reporter.info(response))
     *    .catch(err => las.reporter.error(err));
     */
    var Las = /** @class */ (function () {
        function Las(context) {
            this.context = context;
            this._configured = false;
            context.bind(context_1.Types.HttpService).to(http_service_1.HttpService);
            context.bind(context_1.Types.OrchestrationMethods)
                .to(orchestration_methods_1.OrchestrationMethods).inSingletonScope();
            context.bind(context_1.Types.OrchestrationStarter)
                .to(orchestration_starter_1.OrchestrationStarter).inSingletonScope();
            context.bind(context_1.Types.OrchestrationScanner)
                .to(orchestration_scanner_1.OrchestrationScanner).inSingletonScope();
            context.bind(context_1.Types.Storage)
                .to(cookie_storage_1.CookieStorage).inSingletonScope();
            context.bind(context_1.Types.ServiceStarterFactory)
                .to(service_starter_factory_1.ServiceStarterFactory).inSingletonScope();
            context.bind(context_1.Types.Orchestration)
                .to(orchestration_1.Orchestration).inSingletonScope();
            context.bind(context_1.Types.OrchestrationMetadata)
                .toConstantValue(OrchestrationMetadata);
            context.bind(context_1.Types.I18N)
                .to(i18n_1.I18N).inSingletonScope();
        }
        Las.prototype.configure = function (method) {
            var _this = this;
            if (this._configured) {
                throw new Error('already configured');
            }
            this._configured = true;
            var syntax = new las_configuration_1.LasConfigurationSyntax();
            method(syntax);
            var context = this.context;
            this._autoStartServices = syntax.autoStartServices;
            context.bind(context_1.Types.Template).to(syntax.reporter).inSingletonScope();
            context.bind(context_1.Types.UUID).toConstantValue(syntax.uuid);
            context.bind(context_1.Types.Language).toConstantValue(syntax.language);
            syntax.services.forEach(function (service) { return _this.register(service); });
            return this;
        };
        Object.defineProperty(Las.prototype, "i18n", {
            get: function () {
                if (!this.$i18n) {
                    this.$i18n = this.context.get(context_1.Types.I18N);
                }
                return this.$i18n;
            },
            enumerable: true,
            configurable: true
        });
        Las.prototype.getHostname = function () {
            var _this = this;
            if (!this.$hostname) {
                this.$hostname = this.context.get(context_1.Types.OrchestrationStarter)
                    .start()
                    .then(function (info) { return _this.hostname = info.hostname; });
            }
            return this.$hostname;
        };
        Las.prototype.register = function (service) {
            var _this = this;
            return this.afterConfigure(function () {
                _this.context.bind(service).to(service).inSingletonScope();
                _this._autoStartServices && setTimeout(function () {
                    var instance = _this.context.get(service);
                    instance.starter.install()
                        .catch(function () { return; });
                });
            });
        };
        Las.prototype.get = function (service) {
            var _this = this;
            return this.afterConfigure(function () {
                if (!_this.context.isBound(service)) {
                    console.warn("[WARNING] considere adicionar [[" + service.name + "]] \u00E0 [[las::configure::withServices]]");
                    _this.register(service);
                }
                return _this.context.get(service);
            });
        };
        Object.defineProperty(Las.prototype, "reporter", {
            get: function () {
                return this.context.get(context_1.Types.Template);
            },
            enumerable: true,
            configurable: true
        });
        Las.prototype.start = function () {
            var _this = this;
            return this.afterConfigure(function () {
                return _this.context.get(context_1.Types.OrchestrationStarter).start()
                    .then(function (_a) {
                    var hostname = _a.hostname;
                    _this.hostname = hostname;
                    return;
                });
            });
        };
        Las.prototype.afterConfigure = function (callback) {
            if (!this._configured) {
                this.configure(function (configuration) { return configuration.withDefaults(); });
            }
            return callback();
        };
        return Las;
    }());
    exports.Las = Las;
    /**
     * core:started // Quanto o ${las} está pronto para uso
     * core:ready // Quanto todos os módulos estão prontos
     *
     * core:module-started:${module}
     * core:module-installed:${module}
     * core:error
     *
     * printer:before-print
     * printer:printed
     */
    exports.las = new Las(context_1.context);
});

//# sourceMappingURL=las.js.map
