define(["require", "exports", "tslib", "./user-choice", "../context"], function (require, exports, tslib_1, user_choice_1, context_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var HiddenDisplay = /** @class */ (function () {
        function HiddenDisplay() {
        }
        HiddenDisplay.prototype.close = function () {
            return;
        };
        return HiddenDisplay;
    }());
    exports.HiddenDisplay = HiddenDisplay;
    var HiddenReporter = /** @class */ (function () {
        function HiddenReporter() {
            this.wait = {
                userChoice: function () {
                    return Promise.reject(user_choice_1.UserChoice.CANCEL);
                },
                userInstall: function () {
                    return Promise.resolve();
                }
            };
            this.alert = {
                searching: function () {
                    return new HiddenDisplay();
                },
                updating: function () {
                    return new HiddenDisplay();
                },
                installing: function () {
                    return new HiddenDisplay();
                },
                starting: function () {
                    return new HiddenDisplay();
                },
                error: function (_) {
                    return new HiddenDisplay();
                },
                success: function (_) {
                    return new HiddenDisplay();
                },
                show: function (_) {
                    return new HiddenDisplay();
                }
            };
        }
        HiddenReporter = tslib_1.__decorate([
            context_1.injectable()
        ], HiddenReporter);
        return HiddenReporter;
    }());
    exports.HiddenReporter = HiddenReporter;
});

//# sourceMappingURL=hidden-reporter.js.map
