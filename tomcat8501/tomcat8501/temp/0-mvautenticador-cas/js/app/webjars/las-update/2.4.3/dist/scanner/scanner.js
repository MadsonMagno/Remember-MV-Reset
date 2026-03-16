define(["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var Scanner = /** @class */ (function () {
        function Scanner(data) {
            this.batchSize = 1;
            this.data = data;
        }
        Scanner.prototype.batch = function (size) {
            this.batchSize = size;
            return this;
        };
        Scanner.prototype.find = function (test) {
            return this.findRecursive(test, 0);
        };
        Scanner.prototype.findRecursive = function (test, current) {
            var _this = this;
            var length = this.data.length;
            var end = current + this.batchSize;
            if (current > length) {
                return Promise.resolve(null);
            }
            var data = this.data.slice(current, end);
            var promises = data.map(function (item, i) { return Promise.resolve(test(item, current + i)); });
            return Promise.all(promises)
                .then(function (responses) {
                var i = responses.findIndex(function (i) { return i; });
                return i >= 0 ? data[i] : _this.findRecursive(test, end);
            });
        };
        return Scanner;
    }());
    exports.Scanner = Scanner;
});

//# sourceMappingURL=scanner.js.map
