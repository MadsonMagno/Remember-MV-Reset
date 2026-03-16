define(["require", "exports"], function (require, exports) {
    "use strict";
    var BioIdCore = (function () {
        function BioIdCore() {
        }
        BioIdCore.prototype.notifyClient = function (p_urlClient, p_rut, p_token, p_appName, successCallback, errorCallback) {
            $.support.cors = true;
            $.ajax({
                url: p_urlClient + p_rut + "/" + p_token + "/" + p_appName,
                type: "GET",
                crossDomain: true,
                dataType: 'jsonp',
                async: false,
                success: successCallback,
                error: errorCallback
            });
        };
        return BioIdCore;
    }());
    var biodIdCore = new BioIdCore();
    return biodIdCore;
});
