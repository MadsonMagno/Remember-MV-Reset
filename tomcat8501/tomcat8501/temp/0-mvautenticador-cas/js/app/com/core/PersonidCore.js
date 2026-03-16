define(["require", "exports"], function (require, exports) {
    "use strict";
    var PersonidCore = (function () {
        function PersonidCore() {
        }
        PersonidCore.prototype.requestVerify = function (login) {
            return $.ajax({
                url: "personid/fingerprint/verify/" + login,
                cache: false,
                type: "GET",
                dataType: "json"
            });
        };
        PersonidCore.prototype.showClient = function (url) {
            var iframe = document.createElement('iframe');
            iframe.src = url;
            iframe.style.display = 'none';
            document.body.appendChild(iframe);
            setTimeout(function () { return document.body.removeChild(iframe); }, 1000);
        };
        return PersonidCore;
    }());
    var personidCore = new PersonidCore();
    return personidCore;
});
