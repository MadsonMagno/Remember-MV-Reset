define(["require", "exports", "tslib", "../context", "../template/user-choice", "../error/error", "./orchestration-scanner", "./orchestration-methods", "../utils/semver-utils", "../utils/timer-utils"], function (require, exports, tslib_1, context_1, user_choice_1, error_1, orchestration_scanner_1, orchestration_methods_1, semver_utils_1, timer_utils_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    /**
     * Algum motivo obscuro impede que o código funcione com mais de uma repetição.
     */
    exports.MAX_UPDATE_RETRY_TIMES = 1;
    var OrchestrationStarter = /** @class */ (function () {
        function OrchestrationStarter(reporter, scanner, methods, metadata) {
            this.reporter = reporter;
            this.scanner = scanner;
            this.methods = methods;
            this.metadata = metadata;
        }
        OrchestrationStarter.prototype.start = function () {
            if (!this.cache) {
                return this.restart();
            }
            return this.cache;
        };
        OrchestrationStarter.prototype.restart = function () {
            return this.cache = this.scan();
        };
        OrchestrationStarter.prototype.scan = function (retryTimes) {
            if (retryTimes === void 0) { retryTimes = 0; }
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var searching, info, e_1;
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            searching = this.reporter.alert.searching();
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, 3, 4, 5]);
                            return [4 /*yield*/, this.scanner.scan()];
                        case 2:
                            info = _a.sent();
                            return [3 /*break*/, 5];
                        case 3:
                            e_1 = _a.sent();
                            return [2 /*return*/, this.userChoice()]; // Não foi possível encontrar o LAS;
                        case 4:
                            searching.close();
                            return [7 /*endfinally*/];
                        case 5:
                            if (!(semver_utils_1.SemverUtils.compare(info.release, this.metadata.release) === semver_utils_1.Comparison.LOWER)) return [3 /*break*/, 8];
                            if (retryTimes > exports.MAX_UPDATE_RETRY_TIMES) {
                                this.reporter.alert.error(new error_1.UpdateCicleError());
                                return [2 /*return*/, info];
                            }
                            return [4 /*yield*/, this.update(info)];
                        case 6:
                            _a.sent();
                            return [4 /*yield*/, this.scan(retryTimes + 1)];
                        case 7: return [2 /*return*/, _a.sent()];
                        case 8: return [2 /*return*/, info];
                    }
                });
            });
        };
        OrchestrationStarter.prototype.update = function (info) {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var updating;
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            updating = this.reporter.alert.updating();
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, , 5, 6]);
                            return [4 /*yield*/, this.methods.install(info, this.metadata)];
                        case 2:
                            _a.sent();
                            return [4 /*yield*/, this.methods.shutdown(info)];
                        case 3:
                            _a.sent();
                            return [4 /*yield*/, timer_utils_1.TimerUtils.wait(2000)];
                        case 4:
                            _a.sent();
                            return [3 /*break*/, 6];
                        case 5:
                            updating.close();
                            return [7 /*endfinally*/];
                        case 6: return [2 /*return*/];
                    }
                });
            });
        };
        OrchestrationStarter.prototype.userChoice = function () {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                var answer, _a;
                return tslib_1.__generator(this, function (_b) {
                    switch (_b.label) {
                        case 0: return [4 /*yield*/, this.reporter.wait.userChoice()];
                        case 1:
                            answer = _b.sent();
                            _a = answer;
                            switch (_a) {
                                case user_choice_1.UserChoice.DOWNLOAD: return [3 /*break*/, 2];
                                case user_choice_1.UserChoice.RETRY: return [3 /*break*/, 4];
                                case user_choice_1.UserChoice.CANCEL: return [3 /*break*/, 5];
                            }
                            return [3 /*break*/, 6];
                        case 2: return [4 /*yield*/, this.download()];
                        case 3:
                            _b.sent();
                            return [2 /*return*/, this.scan()];
                        case 4: return [2 /*return*/, this.scan()];
                        case 5: throw new error_1.UnsupportedOperationError('user choice cancel');
                        case 6: throw new error_1.UnsupportedOperationError('unknow choice');
                    }
                });
            });
        };
        OrchestrationStarter.prototype.download = function () {
            return tslib_1.__awaiter(this, void 0, void 0, function () {
                return tslib_1.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.methods.download()];
                        case 1:
                            _a.sent();
                            return [4 /*yield*/, this.reporter.wait.userInstall()];
                        case 2:
                            _a.sent();
                            return [2 /*return*/];
                    }
                });
            });
        };
        OrchestrationStarter = tslib_1.__decorate([
            context_1.injectable(),
            tslib_1.__param(0, context_1.inject(context_1.Types.Template)),
            tslib_1.__param(1, context_1.inject(context_1.Types.OrchestrationScanner)),
            tslib_1.__param(2, context_1.inject(context_1.Types.OrchestrationMethods)),
            tslib_1.__param(3, context_1.inject(context_1.Types.OrchestrationMetadata)),
            tslib_1.__metadata("design:paramtypes", [Object, orchestration_scanner_1.OrchestrationScanner,
                orchestration_methods_1.OrchestrationMethods, Object])
        ], OrchestrationStarter);
        return OrchestrationStarter;
    }());
    exports.OrchestrationStarter = OrchestrationStarter;
});

//# sourceMappingURL=orchestration-starter.js.map
