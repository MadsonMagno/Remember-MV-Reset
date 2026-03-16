define(["require", "exports", "tslib", "../utils/browser-utils"], function (require, exports, tslib_1, browser_utils_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var HttpBatch = /** @class */ (function () {
        function HttpBatch(url, configuration) {
            if (configuration === void 0) { configuration = {}; }
            var _a = configuration.method, method = _a === void 0 ? 'GET' : _a, headers = configuration.headers, params = configuration.params, config = tslib_1.__rest(configuration, ["method", "headers", "params"]);
            var encoded = params && browser_utils_1.BrowserUtils.encodeParams(params);
            if (encoded) {
                url += "?" + encoded;
            }
            var httpRequest = this.httpRequest = this.makeRequest(method, url);
            Object.assign(httpRequest, config);
            this.url = url;
            this.method = method;
            this.headers = headers;
        }
        HttpBatch.prototype.send = function (data) {
            var _this = this;
            var _a = this, httpRequest = _a.httpRequest, headers = _a.headers;
            this.setHeaders(headers);
            return new Promise(function (resolve, reject) {
                httpRequest.onreadystatechange = function () {
                    if (httpRequest.readyState === 4 /*httpRequest.DONE*/) {
                        var status_1 = _this.httpRequest.status;
                        if (status_1 >= 200 && status_1 < 300) {
                            resolve(httpRequest);
                        }
                        reject(httpRequest);
                    }
                };
                httpRequest.send(data);
            });
        };
        HttpBatch.prototype.makeRequest = function (method, url) {
            var httpRequest = new XMLHttpRequest();
            httpRequest.open(method, url);
            Object.assign(httpRequest, { method: method, url: url });
            return httpRequest;
        };
        HttpBatch.prototype.setHeaders = function (headers) {
            var httpRequest = this.httpRequest;
            for (var i in headers) {
                if (headers.hasOwnProperty(i)) {
                    httpRequest.setRequestHeader(i, headers[i]);
                }
            }
        };
        return HttpBatch;
    }());
    exports.HttpBatch = HttpBatch;
});

//# sourceMappingURL=http-batch.js.map
