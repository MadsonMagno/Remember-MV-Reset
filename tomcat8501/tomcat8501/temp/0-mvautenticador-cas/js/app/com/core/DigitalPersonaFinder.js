define(["require", "exports", 'fwlas/js/las/lasservice/serviceprogressbar', 'fwlas/js/las/fingerprintdigitalpersona/fingerprintdigitalpersona'], function (require, exports, progressBar, pgkfingerprint) {
    "use strict";
    var FingerPrintAppletLess = (function () {
        function FingerPrintAppletLess() {
            this._eventHandlers = [];
        }
        FingerPrintAppletLess.prototype._doFingerPrintHandler = function (p_fingerPrint) {
            console.log("fingerPrintStatus: " + p_fingerPrint.fingerPrintStatus);
            console.log("deviceStatus: " + p_fingerPrint.deviceStatus);
            this._eventHandlers.forEach(function (value) {
                value(p_fingerPrint);
            }.bind(this));
            progressBar.LasServiceProgressBar.setProgress(100);
        };
        FingerPrintAppletLess.prototype.addEventHandler = function (handler) {
            this._eventHandlers.push(handler);
        };
        FingerPrintAppletLess.prototype.removeEventHandler = function (handler) {
            var index = this._eventHandlers.indexOf(handler);
            if (index > -1) {
                this._eventHandlers.splice(index, 1);
            }
        };
        FingerPrintAppletLess.prototype.stop = function () {
            if (this._fingerPrintService) {
                this._fingerPrintService.stop();
            }
        };
        FingerPrintAppletLess.prototype.start = function () {
            progressBar.LasServiceProgressBar.setProgress(10);
            if (!this._fingerPrintService) {
                this._fingerPrintService = pgkfingerprint.FingerPrintDigitalPersona;
                this._fingerPrintService.setHandlerFunction(this._doFingerPrintHandler.bind(this));
            }
            this._fingerPrintService.start();
        };
        return FingerPrintAppletLess;
    }());
    exports.FingerPrintAppletLess = FingerPrintAppletLess;
});
