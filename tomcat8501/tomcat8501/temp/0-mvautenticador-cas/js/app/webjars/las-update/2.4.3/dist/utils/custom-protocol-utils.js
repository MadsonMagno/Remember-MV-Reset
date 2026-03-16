define(["require", "exports", "./browser-utils"], function (require, exports, browser_utils_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var CustomProtocolUtils = /** @class */ (function () {
        function CustomProtocolUtils() {
        }
        CustomProtocolUtils.open = function (url) {
            if (navigator.msLaunchUri) {
                navigator.msLaunchUri(url);
                return;
            }
            else {
                browser_utils_1.BrowserUtils.createIFrame(url);
            }
        };
        return CustomProtocolUtils;
    }());
    exports.CustomProtocolUtils = CustomProtocolUtils;
});

//# sourceMappingURL=custom-protocol-utils.js.map
