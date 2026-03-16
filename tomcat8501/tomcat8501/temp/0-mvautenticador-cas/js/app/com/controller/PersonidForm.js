define(["require", "exports", '../core/i18n', '../core/SGUCore', '../core/PersonidCore'], function (require, exports, i18n, SGU, personid) {
    "use strict";
    var PersonidForm = (function () {
        function PersonidForm() {
            this._template = $($('#AUTHENTICATION_PERSONID').html());
            this._flowExecutionKey = this._template.find('#execution').val();
            this._template.find('#username').on('change', function (ev) {
                var username = $(ev.target).val().toUpperCase();
                if (username != '') {
                    errors.removerError('username');
                }
                SGU.companyByUsername(username, this.changeUserNameSuccess.bind(this), this.changeUserNameError.bind(this));
                this.changebuttonContinue();
            }.bind(this));
            this._template.find('#username').keyup(function (ev) {
                var code = (ev.keyCode ? ev.keyCode : ev.which);
                if (code == 13) {
                    ev.preventDefault();
                    this._template.find('#btnContinue').click();
                }
            }.bind(this));
            this._template.find('#companies').on('change', function (ev) {
                this.changebuttonContinue();
            }.bind(this));
            this._template.find('#btnContinue').on('click', function (ev) {
                if (this._template.find('#btnContinue').hasClass("btn-continue")) {
                    personid.requestVerify(this._template.find('#username').val())
                        .done(this.requestUrlPersonidSuccess.bind(this))
                        .fail(this.requestUrlPersonidError.bind(this));
                }
            }.bind(this));
            this._template.find('#btnBack').on('click', function (ev) {
                this._template.find('#bioidFingerPanel').hide();
                this._template.find('#bioidUserPanel').show();
            }.bind(this));
            this._template.on('submit', function (ev) {
                if (this._template.find('#password').val() != '') {
                    this._template.find('#type').val("AUTHENTICATION_PERSONID");
                    this._template.find('#timezone').val(SGU.getTimezoneGMT());
                    return true;
                }
                ev.preventDefault();
                return false;
            }.bind(this));
            if (this._template.find('#username').val() != '') {
                this._template.find('#username').trigger('change');
            }
            else {
                this.changebuttonContinue();
            }
        }
        PersonidForm.prototype.changeUserNameSuccess = function (data, textStatus, jqXHR) {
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
        PersonidForm.prototype.changebuttonContinue = function () {
            var username = this._template.find('#username').val();
            var selectCompany = this._template.find('#companies').val();
            if (username == '' || username == null || selectCompany == '' || selectCompany == null) {
                this._template.find('#btnContinue').addClass("btn-continue-disabled").removeClass("btn-continue");
            }
            else {
                this._template.find('#btnContinue').addClass("btn-continue").removeClass("btn-continue-disabled");
            }
        };
        PersonidForm.prototype.changeUserNameError = function (jqXHR, textStatus, errorThrow) {
            this._template.find('#companies')
                .find('option')
                .remove();
        };
        PersonidForm.prototype.requestUrlPersonidError = function (jqXHR, textStatus, errorThrow) {
            if (jqXHR.status == 404) {
                errors.addError('username', i18n.get('screen.welcome.bioid.fingerprint.not.found'));
                this._template.find('#password').val('');
            }
            this._template.find('#btsubmit').trigger('click');
        };
        PersonidForm.prototype.requestUrlPersonidSuccess = function (data) {
            this._template.find('#bioidUserPanel').hide();
            this._template.find('#labelUser').text(this._template.find('#username').val().toUpperCase());
            this._template.find('#bioidFingerPanel').show();
            if (data != null && data.readerUrl) {
                this._template.find('#password').val(data.result);
                personid.showClient(data.readerUrl);
                this._template.find('#btsubmit').trigger('click');
            }
        };
        PersonidForm.prototype.onShow = function () {
            eval(this._template.find('#scriptExecution').text());
        };
        PersonidForm.prototype.onHide = function () {
        };
        ;
        Object.defineProperty(PersonidForm.prototype, "title", {
            get: function () {
                return i18n.get('screen.welcome.bioid.tab.name');
            },
            enumerable: true,
            configurable: true
        });
        Object.defineProperty(PersonidForm.prototype, "html", {
            get: function () {
                return this._template;
            },
            enumerable: true,
            configurable: true
        });
        return PersonidForm;
    }());
    exports.PersonidForm = PersonidForm;
});
