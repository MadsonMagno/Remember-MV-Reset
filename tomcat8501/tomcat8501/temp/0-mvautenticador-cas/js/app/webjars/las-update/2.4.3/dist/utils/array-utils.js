define(["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var ArrayUtils = /** @class */ (function () {
        function ArrayUtils() {
        }
        ArrayUtils.range = function (begin, end) {
            var start = Math.min(begin, end);
            var length = Math.max(begin, end) - start + 1;
            return Array.from(Array(length)).map(function (_, i) { return i + start; });
        };
        return ArrayUtils;
    }());
    exports.ArrayUtils = ArrayUtils;
});

//# sourceMappingURL=array-utils.js.map
