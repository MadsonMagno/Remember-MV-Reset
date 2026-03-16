define(["require", "exports", '../core/i18n', '../core/SGUCore'], function (require, exports, i18n, SGU) {
    "use strict";
    var CompanyForm = (function () {
        function CompanyForm() {
            this._template = $($('#COMPANY_SGU').html());
            var username = this._template.find('#username').val().toUpperCase();
            var documentCode = this._template.find('#documentCode').val();
            var hostname = this._template.find('#hostname').val();
            if(documentCode != null){
                SGU.companyByUsernameOn(username, documentCode,this.changeUserNameSuccess.bind(this), this.changeUserNameError.bind(this));
            }else{
                SGU.companyByUsername(username, this.changeUserNameSuccess.bind(this), this.changeUserNameError.bind(this));
                }
        }

        CompanyForm.prototype.changeUserNameSuccess = function (data, textStatus, jqXHR) {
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

                  new Promise((resolve, reject) => {
                      let interval = setInterval(function() {
                           var btnCompany = document.querySelector('#btn-company')
                          if(btnCompany != null){
                              clearInterval(interval);
                              resolve(btnCompany)
                          }
                      }, 100);
                  }).then(result => {
                      console.log(result)
                      result.click();
                    }).catch(error => {
                      console.error(error)
                    })

                }
            }
        };
        CompanyForm.prototype.changeUserNameError = function (jqXHR, textStatus, errorThrow) {
            this._template.find('#companies')
                .find('option')
                .remove();
        };
        Object.defineProperty(CompanyForm.prototype, "title", {
            get: function () {
                return i18n.get('screen.welcome.login.label.tab.username.password');
            },
            enumerable: true,
            configurable: true
        });
        Object.defineProperty(CompanyForm.prototype, "html", {
            get: function () {
                return this._template;
            },
            enumerable: true,
            configurable: true
        });
        CompanyForm.prototype.onShow = function () {
            eval(this._template.find('#scriptExecution').text());
        };
        CompanyForm.prototype.onHide = function () {
        };
        ;
        return CompanyForm;
    }());
    exports.CompanyForm = CompanyForm;
});
