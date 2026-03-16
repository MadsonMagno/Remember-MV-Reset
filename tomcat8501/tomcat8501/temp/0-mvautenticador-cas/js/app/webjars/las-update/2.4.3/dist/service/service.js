define(["require", "exports", "tslib", "../http/http-service", "../context", "./service-starter-factory", "../error/error"], function (require, exports, tslib_1, http_service_1, context_1, service_starter_factory_1, error_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var AbstractService = /** @class */ (function () {
        function AbstractService(factory, httpService, reporter) {
            this.starter = factory.build(this.metadata());
            this.http = httpService;
            this.reporter = reporter;
        }
        AbstractService.prototype.info = function () {
            var _this = this;
            return this.starter.start()
                .then(function (info) { return _this.http.get(info._links.self.href + "/", {
                params: { version: _this.metadata().release },
                headers: {
                    'Authorization': "TOKEN " + info.token
                }
            }).send(); })
                .then(function (_a) {
                var responseText = _a.responseText;
                return JSON.parse(responseText);
            });
        };
        AbstractService.prototype.run = function (callback) {
            var _this = this;
            return this.starter
                .start()
                .then(function (info) { return callback(info)
                .catch(function (err) {
                if (err instanceof XMLHttpRequest) {
                    var _a = err, status_1 = _a.status, url = _a.url;
                    if ([404, 0].indexOf(status_1) >= 0 && url.startsWith(info._links.self.href)) {
                        throw new error_1.UnavailableServiceError(_this.metadata());
                    }
                }
                throw err;
            }); });
        };
        AbstractService = tslib_1.__decorate([
            context_1.injectable(),
            tslib_1.__param(0, context_1.inject(context_1.Types.ServiceStarterFactory)),
            tslib_1.__param(1, context_1.inject(context_1.Types.HttpService)),
            tslib_1.__param(2, context_1.inject(context_1.Types.Template)),
            tslib_1.__metadata("design:paramtypes", [service_starter_factory_1.ServiceStarterFactory,
                http_service_1.HttpService, Object])
        ], AbstractService);
        return AbstractService;
    }());
    exports.AbstractService = AbstractService;
});

//# sourceMappingURL=service.js.map
