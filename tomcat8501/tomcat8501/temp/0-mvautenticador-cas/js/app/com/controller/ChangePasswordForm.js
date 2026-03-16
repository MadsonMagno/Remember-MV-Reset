define(["require", "exports"], function (require, exports) {
    "use strict";
    var ChangePasswordForm = (function () {
        function ChangePasswordForm() {
            $('#btnChange').on('click', function (event) {
                $("#eventId").val('submitChangePassword');
            });
            $('#btnCancel').on('click', function (event) {
                $("#eventId").val('submitCancel');
                $("form:first").submit();
            });
            eval($('#scriptExecution').text());
        }
        return ChangePasswordForm;
    }());
    exports.ChangePasswordForm = ChangePasswordForm;
});
