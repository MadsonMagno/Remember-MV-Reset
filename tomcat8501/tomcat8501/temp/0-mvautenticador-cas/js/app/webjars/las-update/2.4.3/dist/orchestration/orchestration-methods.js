define(["require", "exports", "tslib", "../http/http-service", "../context", "../utils/browser-utils", "../error/error"], function (require, exports, tslib_1, http_service_1, context_1, browser_utils_1, error_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var Methods;
    (function (Methods) {
        Methods[Methods["INFO"] = 0] = "INFO";
        Methods[Methods["START"] = 1] = "START";
        Methods[Methods["INSTALL"] = 2] = "INSTALL";
    })(Methods = exports.Methods || (exports.Methods = {}));
    var OrchestrationMethods = /** @class */ (function () {
        function OrchestrationMethods(http, metadata) {
            this.http = http;
            this.metadata = metadata;
        }
        OrchestrationMethods.prototype.info = function (orchestration, service) {
            var path = !service ? '' : "modules/" + service.release;
            return this.http.get(orchestration._links.self.href + "/" + path, {
                params: { version: this.metadata.release },
                headers: { 'Authentication': "TOKEN " + orchestration.token }
            })
                .send()
                .then(function (_a) {
                var responseText = _a.responseText;
                return JSON.parse(responseText);
            });
        };
        OrchestrationMethods.prototype.start = function (orchestration, service) {
            return this.http.post(orchestration._links.self.href + "/modules/" + service.release + "/start", {
                params: { version: this.metadata.release },
                headers: { 'Authentication': "TOKEN " + orchestration.token }
            })
                .send()
                .then(function (_a) {
                var responseText = _a.responseText;
                return JSON.parse(responseText);
            })
                .catch(function (err) {
                // Serviço previamente inicializado
                if (err instanceof XMLHttpRequest && err.status === 406) {
                    return JSON.parse(err.responseText);
                }
                throw err;
            });
            ;
        };
        OrchestrationMethods.prototype.install = function (orchestration, service) {
            var _this = this;
            return this.getBlob(service)
                .then(function (installer) { return _this.upload(orchestration, service, installer); });
        };
        OrchestrationMethods.prototype.upload = function (orchestration, _a, blob) {
            var release = _a.release;
            var data = new FormData();
            data.append('file', blob);
            return this.http.post(orchestration._links.self.href + "/modules/" + release, {
                params: { version: this.metadata.release },
                headers: {
                    'Authentication': "TOKEN " + orchestration.token
                }
            })
                .send(data)
                .then(function (_a) {
                var responseText = _a.responseText;
                return JSON.parse(responseText);
            })
                .catch(function (err) {
                // Serviço previamente instalado
                if (err instanceof XMLHttpRequest && err.status === 409) {
                    return JSON.parse(err.responseText);
                }
                throw err;
            });
        };
        OrchestrationMethods.prototype.download = function () {
            var path = browser_utils_1.BrowserUtils.getPath(this.metadata.name);
            var uri = path + "/bin/" + this.metadata.release + "-full." + browser_utils_1.BrowserUtils.getExtension();
            window.open(uri);
            return Promise.resolve();
        };
        OrchestrationMethods.prototype.getBlob = function (service) {
            var extension = browser_utils_1.BrowserUtils.getExtension();
            var path = browser_utils_1.BrowserUtils.getPath(service.name);
            return this.http.get(path + "/bin/" + service.release + "." + extension, {
                params: { version: this.metadata.release },
                responseType: 'blob'
            })
                .send()
                .then(function (_a) {
                var response = _a.response;
                return response;
            })
                .catch(function (response) {
                if (response.status === 404) {
                    throw new error_1.UnsupportedOperationalSystemError();
                }
                throw response;
            });
        };
        OrchestrationMethods.prototype.shutdown = function (info) {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var err_1;
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 2, , 3]);
                            return [4 /*yield*/, this.http.post(info._links.self.href + "/shutdown", {
                                    timeout: 200,
                                    params: { version: this.metadata.release },
                                    headers: { 'Authentication': "TOKEN " + info.token }
                                }).send()];
                        case 1:
                            _a.sent();
                            return [3 /*break*/, 3];
                        case 2:
                            err_1 = _a.sent();
                            return [3 /*break*/, 3];
                        case 3: return [2 /*return*/];
                    }
                });
            });
        };
        OrchestrationMethods = tslib_1.__decorate([
            context_1.injectable(),
            tslib_1.__param(0, context_1.inject(context_1.Types.HttpService)),
            tslib_1.__param(1, context_1.inject(context_1.Types.OrchestrationMetadata)),
            tslib_1.__metadata("design:paramtypes", [http_service_1.HttpService, Object])
        ], OrchestrationMethods);
        return OrchestrationMethods;
    }());
    exports.OrchestrationMethods = OrchestrationMethods;
});

//# sourceMappingURL=orchestration-methods.js.map
