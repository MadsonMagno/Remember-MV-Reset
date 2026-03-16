define(["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var TimerUtils = /** @class */ (function () {
        function TimerUtils() {
        }
        TimerUtils.wait = function (ms) {
            return new Promise(function (resolve) { return setTimeout(function () { return resolve(); }, ms); });
        };
        return TimerUtils;
    }());
    exports.TimerUtils = TimerUtils;
});

//# sourceMappingURL=timer-utils.js.map
