define(["require", "exports"], function (require, exports) {
    "use strict";
    var ErrorInterface = (function () {
        function ErrorInterface(config) {
            this._config = config;
            var div = $("<div/>").addClass("errors").css('display', 'none');
            this._config.renderTo.append(div);
            config.items.forEach(function (item, ind) {
                this.addError(item.pathError, item.description);
            });
        }
        ErrorInterface.prototype.addError = function (path, description) {
            if ($('div.errors > p[id=' + path + 'Error]').length == 0) {
                $('.errors').append($("<p/>").attr("id", path + 'Error').text(description));
                this.displayError();
            }
        };
        ErrorInterface.prototype.displayError = function () {
            if (this.isError()) {
                $('div.errors').css('display', 'block');
            }
            else {
                $('div.errors').css('display', 'none');
            }
        };
        ErrorInterface.prototype.isError = function () {
            return $('div.errors > p').length != 0;
        };
        ErrorInterface.prototype.addHtmlError = function (path, html) {
            if ($('div.errors > p[id=' + path + 'Error]').length == 0) {
                $('.errors').append($("<p/>").attr("id", path + 'Error').append(html));
                this.displayError();
            }
        };
        ;
        ErrorInterface.prototype.removerError = function (path) {
            var _div = $('div.errors > p[id=' + path + 'Error]');
            if (_div.length != 0) {
                _div.remove();
                this.displayError();
            }
        };
        return ErrorInterface;
    }());
    exports.ErrorInterface = ErrorInterface;
});
