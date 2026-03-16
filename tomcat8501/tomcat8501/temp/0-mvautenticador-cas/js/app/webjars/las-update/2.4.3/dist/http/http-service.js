define(["require", "exports", "tslib", "../context", "./http-batch"], function (require, exports, tslib_1, context_1, http_batch_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var HttpService = /** @class */ (function () {
        function HttpService() {
            this.defaults = {
                timeout: 30 * 1000
            };
        }
        HttpService.prototype.request = function (url, config) {
            var configuration = Object.assign({}, this.defaults, config);
            return new http_batch_1.HttpBatch(url, configuration);
        };
        HttpService.prototype.get = function (url, config) {
            if (config === void 0) { config = {}; }
            config.method = 'GET';
            return this.request(url, config);
        };
        HttpService.prototype.post = function (url, config) {
            if (config === void 0) { config = {}; }
            config.method = 'POST';
            return this.request(url, config);
        };
        HttpService.prototype.delete = function (url, config) {
            if (config === void 0) { config = {}; }
            config.method = 'DELETE';
            return this.request(url, config);
        };
        HttpService = tslib_1.__decorate([
            context_1.injectable()
        ], HttpService);
        return HttpService;
    }());
    exports.HttpService = HttpService;
});

//# sourceMappingURL=http-service.js.map
