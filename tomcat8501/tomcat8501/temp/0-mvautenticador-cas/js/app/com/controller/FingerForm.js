define(["require", "exports", 'fwlas/js/las/mvupdate/mvupdate', '../core/DigitalPersonaFinder', "fwlas/js/las/fingerprint/efingerprint", '../core/i18n', '../core/SGUCore'], function (require, exports, mvupdate_1, DigitalPersonaFinder_1, efingerprint_1, i18n, SGU) {
    "use strict";
    var FingerForm = (function () {
        function FingerForm() {
            this._minutiaeCurrent = null;
            this._template = $($('#AUTHENTICATION_FINGER').html());
            this._template.find('#username').on('change', function (ev) {
                var username = $(ev.target).val().toUpperCase();
                if (username != '') {
                    errors.removerError('username');
                }
                SGU.companyByUsername(username, this.changeUserNameSuccess.bind(this), this.changeUserNameError.bind(this));
            }.bind(this));
            this._template.on('submit', function () {
                this._template.find('#type').val("AUTHENTICATION_FINGER");
                this._template.find('#timezone').val(SGU.getTimezoneGMT());
                return true;
            }.bind(this));
            if (this._template.find('#username').val() != '') {
                this._template.find('#username').trigger('change');
            }
            this.createFingerFactory();
        }
        FingerForm.prototype.changeUserNameSuccess = function (data, textStatus, jqXHR) {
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
        FingerForm.prototype.changeUserNameError = function (jqXHR, textStatus, errorThrow) {
            this._template.find('#companies')
                .find('option')
                .remove();
        };
        FingerForm.prototype.createFingerFactory = function () {
            mvupdate_1.MVUpdate.setRelativePath('webjars/fwlas/js/las');
            mvupdate_1.MVUpdate.addEventListenerUP(this.initFinger.bind(this));
            mvupdate_1.MVUpdate.initServices();
        };
        FingerForm.prototype.initFinger = function () {
            this._finger = new DigitalPersonaFinder_1.FingerPrintAppletLess();
            this._finger.addEventHandler(this.fingerPrintEventHandler.bind(this));
            this._finger.start();
        };
        FingerForm.prototype.configRestartFinger = function () {
            $('.startFingerLink').click(function () {
                errors.removerError('FingerDeviceNotExist');
                errors.removerError('FingerDeviceNotStartCapture');
                this.initFinger();
            }.bind(this));
        };
        FingerForm.prototype.fingerPrintEventHandler = function (p_fingerPrint) {
            if (p_fingerPrint.deviceStatus == efingerprint_1.EDeviceStatus.BUSY) {
                errors.addHtmlError('FingerDeviceNotStartCapture', i18n.get('screen.welcome.finger.error.device.not.start.capture'));
                this.configRestartFinger();
            }
            else if (p_fingerPrint.deviceStatus == efingerprint_1.EDeviceStatus.DISCONNECTED) {
                errors.addHtmlError('FingerDeviceNotExist', i18n.get('screen.welcome.finger.error.device.not.exist'));
                this.configRestartFinger();
            }
            else if (p_fingerPrint.fingerPrintStatus == efingerprint_1.EFingerPrintStatus.CAPTURED_FEATURE_SEARCH) {
                this._minutiaeCurrent = p_fingerPrint.minutiae;
                this._template.find('#fingerImage').attr("src", "data:image/png;base64," + p_fingerPrint.fingerImage);
                setTimeout(function () {
                    if (this._minutiaeCurrent != null) {
                        this._template.find('#minutia').val(this._minutiaeCurrent);
                        $('#AUTHENTICATION_FINGERForm').submit();
                    }
                    else {
                        errors.addHtmlError('FingerDeviceNotStartCapture', i18n.get('screen.welcome.finger.error.device.not.start.capture'));
                    }
                }.bind(this), 1000);
            }
        };
        FingerForm.prototype.onShow = function () {
            eval(this._template.find('#scriptExecution').text());
            this._template.find('#password').val('');
        };
        FingerForm.prototype.onHide = function () {
        };
        ;
        Object.defineProperty(FingerForm.prototype, "title", {
            get: function () {
                return i18n.get('screen.welcome.login.label.tab.finger');
            },
            enumerable: true,
            configurable: true
        });
        Object.defineProperty(FingerForm.prototype, "html", {
            get: function () {
                return this._template;
            },
            enumerable: true,
            configurable: true
        });
        return FingerForm;
    }());
    exports.FingerForm = FingerForm;
});
