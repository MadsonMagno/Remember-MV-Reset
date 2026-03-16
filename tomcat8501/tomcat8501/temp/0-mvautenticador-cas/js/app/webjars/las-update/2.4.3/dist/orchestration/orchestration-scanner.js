define(["require", "exports", "tslib", "../scanner/scanner", "../utils/array-utils", "../error/error", "../utils/custom-protocol-utils", "../utils/timer-utils", "../context", "./orchestration-methods"], function (require, exports, tslib_1, scanner_1, array_utils_1, error_1, custom_protocol_utils_1, timer_utils_1, context_1, orchestration_methods_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var HOST_KEY = 'las-host';
    var VERSION_REGEXP = /-\d+\.\d+\.\d+(\-SNAPSHOT)?$/g;
    var OrchestrationScanner = /** @class */ (function () {
        function OrchestrationScanner(methods, storage, uuid, _a) {
            var release = _a.release;
            this.methods = methods;
            this.storage = storage;
            this.uuid = uuid;
            this.configuration = {
                start: 32768,
                end: 32818,
                step: 8,
                scanTimes: 3,
                delay: 2000
            };
            this.scanner = new scanner_1.Scanner(array_utils_1.ArrayUtils.range(this.configuration.start, this.configuration.end))
                .batch(this.configuration.step);
            this.releaseRegexp = new RegExp("^" + release.replace(VERSION_REGEXP, ''), 'g');
        }
        OrchestrationScanner.prototype.stored = function () {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var stored, err_1;
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            stored = this.storage.get(HOST_KEY);
                            if (!stored) {
                                throw new error_1.NotFoundError();
                            }
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, this.info(stored)];
                        case 2: return [2 /*return*/, _a.sent()];
                        case 3:
                            err_1 = _a.sent();
                            this.storage.delete(HOST_KEY);
                            throw err_1;
                        case 4: return [2 /*return*/];
                    }
                });
            });
        };
        OrchestrationScanner.prototype.getHost = function (port) {
            return "http://127.0.0.1:" + port;
        };
        OrchestrationScanner.prototype.scan = function () {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var err_2, info;
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 2, , 3]);
                            return [4 /*yield*/, this.stored()];
                        case 1: return [2 /*return*/, _a.sent()];
                        case 2:
                            err_2 = _a.sent();
                            if (!(err_2 instanceof error_1.NotFoundError))
                                throw err_2;
                            return [3 /*break*/, 3];
                        case 3:
                            this.open();
                            return [4 /*yield*/, timer_utils_1.TimerUtils.wait(this.configuration.delay)];
                        case 4:
                            _a.sent();
                            return [4 /*yield*/, this.scanTimes(this.configuration.scanTimes)];
                        case 5:
                            info = _a.sent();
                            this.storage.set(HOST_KEY, info._links.self.href);
                            return [2 /*return*/, info];
                    }
                });
            });
        };
        OrchestrationScanner.prototype.scanTimes = function (times, current) {
            if (current === void 0) { current = 0; }
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var err_3, next;
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 2, , 5]);
                            return [4 /*yield*/, this.scanOnce()];
                        case 1: return [2 /*return*/, _a.sent()];
                        case 2:
                            err_3 = _a.sent();
                            next = current + 1;
                            if (!(err_3 instanceof error_1.NotFoundError && next < times)) return [3 /*break*/, 4];
                            return [4 /*yield*/, timer_utils_1.TimerUtils.wait(this.configuration.delay)];
                        case 3:
                            _a.sent();
                            return [2 /*return*/, this.scanTimes(times, next)];
                        case 4: throw err_3;
                        case 5: return [2 /*return*/];
                    }
                });
            });
        };
        OrchestrationScanner.prototype.check = function (port) {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var err_4;
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 2, , 3]);
                            return [4 /*yield*/, this.info(this.getHost(port))];
                        case 1: return [2 /*return*/, _a.sent()];
                        case 2:
                            err_4 = _a.sent();
                            return [2 /*return*/, null];
                        case 3: return [2 /*return*/];
                    }
                });
            });
        };
        OrchestrationScanner.prototype.scanOnce = function () {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var _this = this;
                var cache, port;
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            cache = {};
                            return [4 /*yield*/, this.scanner
                                    .find(function (port) { return _this.check(port).then(function (response) { return !!(cache[port] = response); }); })];
                        case 1:
                            port = _a.sent();
                            if (port) {
                                return [2 /*return*/, cache[port]];
                            }
                            throw new error_1.NotFoundError();
                    }
                });
            });
        };
        OrchestrationScanner.prototype.info = function (href) {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var info, err_5;
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, 2, , 3]);
                            return [4 /*yield*/, this.methods.info({ token: this.uuid, _links: { self: { href: href } } })];
                        case 1:
                            info = _a.sent();
                            return [3 /*break*/, 3];
                        case 2:
                            err_5 = _a.sent();
                            throw new error_1.NotFoundError();
                        case 3:
                            if (!info.release.match(this.releaseRegexp)) {
                                throw new error_1.UnsupportedOperationError('wrong host');
                            }
                            info.token = this.uuid;
                            return [2 /*return*/, info];
                    }
                });
            });
        };
        /**
         * Gera um novo `uuid` e utiliza-o para abrir uma nova instância do mv-update
         * @return {Promise<string>} Retorna o `uuid` criado
         */
        OrchestrationScanner.prototype.open = function () {
            var data = {
                id: this.uuid,
                version: "1.0.0",
            };
            var uri = this.makeCustomUri(data);
            custom_protocol_utils_1.CustomProtocolUtils.open(uri);
        };
        OrchestrationScanner.prototype.makeCustomUri = function (data) {
            return "mvupdate:connect?" + btoa(JSON.stringify(data));
        };
        OrchestrationScanner = tslib_1.__decorate([
            context_1.injectable(),
            tslib_1.__param(0, context_1.inject(context_1.Types.OrchestrationMethods)),
            tslib_1.__param(1, context_1.inject(context_1.Types.Storage)),
            tslib_1.__param(2, context_1.inject(context_1.Types.UUID)),
            tslib_1.__param(3, context_1.inject(context_1.Types.OrchestrationMetadata)),
            tslib_1.__metadata("design:paramtypes", [orchestration_methods_1.OrchestrationMethods, Object, String, Object])
        ], OrchestrationScanner);
        return OrchestrationScanner;
    }());
    exports.OrchestrationScanner = OrchestrationScanner;
});

//# sourceMappingURL=orchestration-scanner.js.map
