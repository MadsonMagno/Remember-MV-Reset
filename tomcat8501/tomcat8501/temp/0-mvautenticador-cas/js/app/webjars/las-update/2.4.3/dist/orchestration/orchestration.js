define(["require", "exports", "tslib", "./orchestration-starter", "./orchestration-methods", "../context"], function (require, exports, tslib_1, orchestration_starter_1, orchestration_methods_1, context_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var Orchestration = /** @class */ (function () {
        function Orchestration(starter, methods, reporter) {
            this.starter = starter;
            this.methods = methods;
            this.reporter = reporter;
        }
        Orchestration.prototype.afterStart = function (method) {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var orchestrationInfo, err_1, orchestrationInfo_1;
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.starter.start()];
                        case 1:
                            orchestrationInfo = _a.sent();
                            _a.label = 2;
                        case 2:
                            _a.trys.push([2, 4, , 7]);
                            return [4 /*yield*/, method(orchestrationInfo)];
                        case 3: return [2 /*return*/, _a.sent()];
                        case 4:
                            err_1 = _a.sent();
                            return [4 /*yield*/, this.starter.restart()];
                        case 5:
                            orchestrationInfo_1 = _a.sent();
                            return [4 /*yield*/, method(orchestrationInfo_1)];
                        case 6: return [2 /*return*/, _a.sent()];
                        case 7: return [2 /*return*/];
                    }
                });
            });
        };
        Orchestration.prototype.alert = function (type, service, method) {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var alert;
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            alert = this.reporter.alert[type](service);
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, , 3, 4]);
                            return [4 /*yield*/, method()];
                        case 2: return [2 /*return*/, _a.sent()];
                        case 3:
                            alert.close();
                            return [7 /*endfinally*/];
                        case 4: return [2 /*return*/];
                    }
                });
            });
        };
        Orchestration.prototype.info = function (service) {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var _this = this;
                return tslib_1.__generator(this, function (_a) {
                    return [2 /*return*/, this.afterStart(function (info) { return _this.methods.info(info, service); })];
                });
            });
        };
        Orchestration.prototype.start = function (service) {
            var _this = this;
            return this.afterStart(function (info) {
                return _this.alert('starting', service, function () { return _this.methods.start(info, service); });
            });
        };
        Orchestration.prototype.install = function (service) {
            var _this = this;
            return this.afterStart(function (info) {
                return _this.alert('installing', service, function () { return _this.methods.install(info, service); });
            });
        };
        Orchestration = tslib_1.__decorate([
            context_1.injectable(),
            tslib_1.__param(0, context_1.inject(context_1.Types.OrchestrationStarter)),
            tslib_1.__param(1, context_1.inject(context_1.Types.OrchestrationMethods)),
            tslib_1.__param(2, context_1.inject(context_1.Types.Template)),
            tslib_1.__metadata("design:paramtypes", [orchestration_starter_1.OrchestrationStarter,
                orchestration_methods_1.OrchestrationMethods, Object])
        ], Orchestration);
        return Orchestration;
    }());
    exports.Orchestration = Orchestration;
});

//# sourceMappingURL=orchestration.js.map
