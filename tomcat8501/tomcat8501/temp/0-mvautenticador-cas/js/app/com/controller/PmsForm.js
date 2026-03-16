define(["require", "exports", '../core/i18n', '../core/SGUCore'], function (require, exports, i18n, SGU) {
    "use strict";
    var PmsForm = (function () {
        function PmsForm() {
            this._template = $($('#AUTHENTICATION_PMS').html());
            this._template.find('#username').on('change', function (ev) {
                var username = $(ev.target).val().toUpperCase();
                if (username != '') {
                    errors.removerError('username');
                }
                SGU.companyByUsername(username, this.changeUserNameSuccess.bind(this), this.changeUserNameError.bind(this));
            }.bind(this));
            this._template.find('#password').keypress(function (e) {
                var s = String.fromCharCode(e.which);
                var capslockEle = this._template.find('#capslock-on');
                if (s.toUpperCase() === s && s.toLowerCase() !== s && !e.shiftKey) {
                    capslockEle.css("display", 'block');
                }
                else {
                    capslockEle.css("display", 'none');
                }
            }.bind(this));
            this._template.on('submit', function () {
                this._template.find('#type').val("AUTHENTICATION_PMS");
                this._template.find('#timezone').val(SGU.getTimezoneGMT());
                return true;
            }.bind(this));
            if (this._template.find('#username').val() != '') {
                this._template.find('#username').trigger('change');
            }
        }
        PmsForm.prototype.changeUserNameSuccess = function (data, textStatus, jqXHR) {
            this._template.find('#companies')
                .find('option')
                .remove();
            if (data.info.success) {
                if (data.data.length != 1) {
                    this._template.find('#companies').append("<option value=''>" + i18n.get('screen.welcome.select.label') + "</option>");
                }
                $.each(data.data, function (index, company) {
                    this._template.find('#companies').append("<option value='" + company.id + "'>" + company.description + "</option>");
                }.bind(this));
                if (data.data.length == 1) {
                    this._template.find('#companies option:eq(0)').attr("selected", "selected");
                }
            }
        };
        PmsForm.prototype.changeUserNameError = function (jqXHR, textStatus, errorThrow) {
            this._template.find('#companies')
                .find('option')
                .remove();
        };
        PmsForm.prototype.onShow = function () {
            eval(this._template.find('#scriptExecution').text());
            this._template.find('#password').val('');
            this._template.find('#capslock-on').hide();
        };
        PmsForm.prototype.onHide = function () {
        };
        ;
        Object.defineProperty(PmsForm.prototype, "title", {
            get: function () {
                return i18n.get('screen.welcome.login.label.tab.username.password');
            },
            enumerable: true,
            configurable: true
        });
        Object.defineProperty(PmsForm.prototype, "html", {
            get: function () {
                return this._template;
            },
            enumerable: true,
            configurable: true
        });
        return PmsForm;
    }());
    exports.PmsForm = PmsForm;
});
