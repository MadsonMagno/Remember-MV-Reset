define(["require", "exports", '../core/i18n'], function (require, exports, i18n) {
    "use strict";
    var DelegateForm = (function () {
        function DelegateForm(clientDelegateUrl, onlyAutheticationDelegate) {
            if (onlyAutheticationDelegate) {
                top.location.href = clientDelegateUrl;
            }
            this._template = $($('#AUTHENTICATION_DELEGATE').html());
            this._template.find("#OpenamClientBtn").val(i18n.get('screen.welcome.delegate.btn.opeam'));
            this._template.find("#OpenamClientBtn").on("click", function () {
                top.location.href = clientDelegateUrl;
            });
        }
        DelegateForm.prototype.onShow = function () {
            eval(this._template.find('#scriptExecution').text());
        };
        DelegateForm.prototype.onHide = function () {
        };
        ;
        Object.defineProperty(DelegateForm.prototype, "title", {
            get: function () {
                return i18n.get('screen.welcome.login.label.tab.delegate');
            },
            enumerable: true,
            configurable: true
        });
        Object.defineProperty(DelegateForm.prototype, "html", {
            get: function () {
                return this._template;
            },
            enumerable: true,
            configurable: true
        });
        return DelegateForm;
    }());
    exports.DelegateForm = DelegateForm;
});
