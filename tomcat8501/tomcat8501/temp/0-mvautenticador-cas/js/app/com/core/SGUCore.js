define(["require", "exports"], function (require, exports) {
    "use strict";
    var SGUCore = (function () {
        function SGUCore() {
        }
        SGUCore.prototype.companyByUsername = function (username, successCallback, errorCallback) {
            username = username.toUpperCase();
            var url = 'authentication/api/companies/' + username + '/sgu';
            $.ajax({
                cache: false,
                url: url,
                type: "GET",
                dataType: "json",
                async: false,
                success: successCallback,
                error: errorCallback
            });
        };
        SGUCore.prototype.companyByUsernameOn = function (userName, documentCode, successCallback, errorCallback) {
                    userName = userName.toUpperCase();
                    var url = 'authentication/api/companiesOn/sgu';
                    $.ajax({
                        cache: false,
                        url: url,
                        type: "GET",
                        dataType: "json",
                        data:{
                            userName: userName,
                            documentCode: documentCode
                        },
                        async: false,
                        success: successCallback,
                        error: errorCallback
                    });
         };
        SGUCore.prototype.setHostName = function (hostname, successCallback, errorCallback) {
                    hostname = hostname.toUpperCase();
                    var url = 'license/'+ hostname;
                    $.ajax({
                        cache: false,
                        url: url,
                        type: "POST",
                        dataType: "json",
                        async: false,
                        data:{
                               hostname: hostname,
                        },
                        success: successCallback,
                        error: errorCallback
                    });
                };

        SGUCore.prototype.companyByUsername = function (username, successCallback, errorCallback) {
            username = username.toUpperCase();
            var url = 'authentication/api/companies/' + username + '/sgu';
            $.ajax({
                cache: false,
                url: url,
                type: "GET",
                dataType: "json",
                async: false,
                success: successCallback,
                error: errorCallback
            });
        };
        SGUCore.prototype.usernameByCpf = function (cpf, successCallback, errorCallback) {
            var url = 'authentication/api/username/' + cpf + '/sgu';
            $.ajax({
                cache: false,
                url: url,
                type: "GET",
                dataType: 'json',
                async: false,
                success: successCallback,
                error: errorCallback
            });
        };
        SGUCore.prototype.cpfByUsername = function (username, successCallback, errorCallback) {
            var url = 'authentication/api/cpf/' + username + '/sgu';
            $.ajax({
                cache: false,
                url: url,
                type: "GET",
                dataType: 'json',
                async: false,
                success: successCallback,
                error: errorCallback
            });
        };
        SGUCore.prototype.pad = function (p_num, p_length) {
            var str = "" + p_num;
            while (str.length < p_length) {
                str = '0' + str;
            }
            return str;
        };
        SGUCore.prototype.getTimezoneGMT = function () {
            var offset = new Date().getTimezoneOffset();
            var reuslt = ((offset < 0 ? '+' : '-') +
                this.pad(Math.abs(offset / 60), 2) +
                this.pad(Math.abs(offset % 60), 2));
            return 'GMT' + reuslt;
        };
        return SGUCore;
    }());
    var SGU = new SGUCore();
    return SGU;
});
