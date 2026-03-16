define(["require", "exports"], function (require, exports) {
    "use strict";
    var I18N = (function () {
        function I18N() {
            this._prop = {};
        }
        I18N.prototype.put = function (key, value) {
            this._prop[key] = value;
        };
        I18N.prototype.get = function (key) {
            return this._prop[key];
        };
        return I18N;
    }());
    var i18n = new I18N();
    return i18n;
});
