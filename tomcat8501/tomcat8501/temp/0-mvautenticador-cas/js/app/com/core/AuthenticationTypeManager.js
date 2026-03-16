define(["require", "exports"], function (require, exports) {
    "use strict";
    var TabAuthenticationTypeManager = (function () {
        function TabAuthenticationTypeManager() {
            this._authenticationTypes = [];
            this._indexAuthenticationTypes = [];
        }
        TabAuthenticationTypeManager.prototype.add = function (authenticationType, tabPanelItem) {
            this._authenticationTypes.push(tabPanelItem);
            this._indexAuthenticationTypes.push(authenticationType);
        };
        TabAuthenticationTypeManager.prototype.values = function () {
            return this._authenticationTypes;
        };
        TabAuthenticationTypeManager.prototype.indexTo = function (authenticationType) {
            return this._indexAuthenticationTypes.indexOf(authenticationType);
        };
        return TabAuthenticationTypeManager;
    }());
    var tabAuthenticationTypeManager = new TabAuthenticationTypeManager();
    return tabAuthenticationTypeManager;
});
