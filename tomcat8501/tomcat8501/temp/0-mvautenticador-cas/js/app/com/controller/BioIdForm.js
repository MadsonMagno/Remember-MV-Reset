define(["require", "exports", '../core/i18n', '../core/SGUCore', '../core/BioidCore'], function (require, exports, i18n, SGU, bioId) {
    "use strict";
    var BioidForm = (function () {
        function BioidForm(p_appName, p_urlClient) {
            this._appName = p_appName;
            if (p_urlClient.length > 0) {
                if (p_urlClient[p_urlClient.length - 1] != '/') {
                    p_urlClient = p_urlClient + "/";
                }
            }
            this._urlClient = p_urlClient;
            this._template = $($('#AUTHENTICATION_BIOID').html());
            this._token = this._template.find('#lt').val();
            this._template.find('#username').on('change', function (ev) {
                var username = $(ev.target).val().toUpperCase();
                if (username != '') {
                    errors.removerError('username');
                }
                SGU.companyByUsername(username, this.changeUserNameSuccess.bind(this), this.changeUserNameError.bind(this));
                this.changebuttonContinue();
            }.bind(this));
            this._template.find('#companies').on('change', function (ev) {
                this.changebuttonContinue();
            }.bind(this));
            this._template.find('#btnContinue').on('click', function (ev) {
                if (this._template.find('#btnContinue').hasClass("btn-continue")) {
                    this._template.find('#bioidUserPanel').hide();
                    this._template.find('#labelUser').text(this._template.find('#username').val().toUpperCase());
                    this._template.find('#bioidFingerPanel').show();
                    bioId.notifyClient(this._urlClient, this._template.find('#username').val(), this._token, this._appName, this.notifyClientBioidSuccess.bind(this), this.notifyClientBioidError.bind(this));
                }
            }.bind(this));
            this._template.find('#btnBack').on('click', function (ev) {
                this._template.find('#bioidFingerPanel').hide();
                this._template.find('#bioidUserPanel').show();
            }.bind(this));
            this._template.on('submit', function () {
                this._template.find('#type').val("AUTHENTICATION_BIOID");
                this._template.find('#timezone').val(SGU.getTimezoneGMT());
                this._template.find('#password').val(this._template.find('#lt').val());
                return true;
            }.bind(this));
            if (this._template.find('#username').val() != '') {
                this._template.find('#username').trigger('change');
            }
            else {
                this.changebuttonContinue();
            }
        }
        BioidForm.prototype.changeUserNameSuccess = function (data, textStatus, jqXHR) {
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
        BioidForm.prototype.changebuttonContinue = function () {
            var username = this._template.find('#username').val();
            var selectCompany = this._template.find('#companies').val();
            if (username == '' || username == null || selectCompany == '' || selectCompany == null) {
                this._template.find('#btnContinue').addClass("btn-continue-disabled").removeClass("btn-continue");
            }
            else {
                this._template.find('#btnContinue').addClass("btn-continue").removeClass("btn-continue-disabled");
            }
        };
        BioidForm.prototype.changeUserNameError = function (jqXHR, textStatus, errorThrow) {
            this._template.find('#companies')
                .find('option')
                .remove();
        };
        BioidForm.prototype.notifyClientBioidError = function (jqXHR, textStatus, errorThrow) {
            this._template.find('#btsubmit').trigger('click');
        };
        BioidForm.prototype.notifyClientBioidSuccess = function (data) {
            if (data != null && data.RunResult.BidResp == '1') {
                this._template.find('#btsubmit').trigger('click');
            }
        };
        BioidForm.prototype.onShow = function () {
            eval(this._template.find('#scriptExecution').text());
        };
        BioidForm.prototype.onHide = function () {
        };
        ;
        Object.defineProperty(BioidForm.prototype, "title", {
            get: function () {
                return i18n.get('screen.welcome.bioid.tab.name');
            },
            enumerable: true,
            configurable: true
        });
        Object.defineProperty(BioidForm.prototype, "html", {
            get: function () {
                return this._template;
            },
            enumerable: true,
            configurable: true
        });
        return BioidForm;
    }());
    exports.BioidForm = BioidForm;
});
