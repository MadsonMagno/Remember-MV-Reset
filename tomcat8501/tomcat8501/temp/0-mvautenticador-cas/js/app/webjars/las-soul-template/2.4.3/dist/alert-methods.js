define(["require", "exports", "las-update"], function (require, exports, las_update_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var DEFAULT_DELAY = 150;
    var BEMATECH_ERROR = "\n<svg id=\"bematech.svg\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"304\" height=\"275\" viewBox=\"0 0 304 275\">\n  <image id=\"imprimir\" width=\"304\" height=\"275\" xlink:href=\"data:img/png;base64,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\"/>\n  <image x=\"123\" y=\"186\" width=\"58\" height=\"41\" xlink:href=\"data:img/png;base64,iVBORw0KGgoAAAANSUhEUgAAADoAAAApCAQAAADO8PKWAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAAmJLR0QAAKqNIzIAAAAJcEhZcwAACxMAAAsTAQCanBgAAAAHdElNRQfgCxUQEgSpODAkAAADPklEQVRYw+3Xb2jVVRzH8dfdH2fp1izNBtJUxsQn5mCMikWSFRkLooLmyBUVXSQS9FGkRWD0R4iM9WDLelATikFYUW2JM8GkVo2kBYW1SXMT5/qjW5l3bd0e2Oj+Offubu5BD/Z5dj7ne77v3++c8/ud74k0y6jLrFBkWJ/pqMwycScMXWhGAyEFGQc3eMA15hvUYbf+nICX2Oxelf72vTYtzofDIsE3LfSyzQntHzX6bErkYq1uS2i3u99w6E3zgsO3JCGpsFfZFMiIXUlINtgdzh8yF3kszVuZ8hjpWmtTmtegNlfoKuUB96Ys6w/rgv235AqdH0x6uaKs0MVB94pcoaf9FXCHMu3FfzUQdIdyhR4L7tSPTWSFdjqX5k3oyBU67tk0QI89suuYl9K8V3WFQvPrQm6vU25MWMNuG50wlY5Yojqh3WqbWHUgMAyl235xjPhKk20Gp0Qy4QPfiIgbcshTnhMjBI00Z0tTpMAfOeCSdam4Pycb0/v3Qkxs2kiBDZWivFyyzLbmoHPQOej/H1qQc2REueUqLFemRLE8EWNG/KJfr17HnZ1N6FI11rvOCksyxpw34KhOBx27WGihdTZa7+op88xXocI9Rn2uzbt+zjppGU+ZBeo9oibXKUvScXu97ifCp0x4I+Xb5FOvzRDJCk/qstOV4e4QtFanN62dIXBSS+1wOFALS5/eYjtsyVCEzkz7PB5N2VzJ0CqvuD5rinNGnPW784grskCJEiVZx5y0NdqWCXqfJqXBYad9p0ePHww6I2bMOOIKFCqyUJlyq62xWqVIMMOLtkdjqdA8Oz0RCO5zULsvMpTSqSpV6WYb1JiX1ve+h6PDidB59mhMCRp3wBsOZP/iMqhKg3rLUtxuDRdWN9LMQq3uTAG+o8mRGeD+01UaPZryW+lzd/QoeRZ5OwV5yK3qLxLJKbtc6/mk2nClfS1VRJrfUp9g/+ppLcYuEpioKi8kXRj73ZHnvYTa9hPrNM0qUvRrdbYnMD4ykF/3rd/cDnZ70MnZBEK16onqw91dblCKDz0UHc2v40sLrLHVM8ZnGzl5l6nu6+5Qa9Rd0TOTn0yxWu2zDyTxlGlZpTTaBf8AtJHTDS3oY84AAAAASUVORK5CYII=\"/>\n</svg>\n";
    var LOADING_ICON = "\n<div class=\"las-progress-circular\">\n  <div class=\"las-progress-circular__wrapper\">\n    <div class=\"las-progress-circular__inner\">\n      <div class=\"las-progress-circular__left\">\n        <div class=\"las-progress-circular__half-circle\"></div>\n      </div>\n      <div class=\"las-progress-circular__right\">\n        <div class=\"las-progress-circular__half-circle\"></div>\n      </div>\n    </div>\n  </div>\n</div>";
    var ERROR_ICON = "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n   <svg version=\"1.1\" id=\"Layer_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n    viewBox=\"0 0 24 24\" style=\"enable-background:new 0 0 24 24;\" xml:space=\"preserve\">\n    <path d=\"M14.6,8L12,10.6L9.4,8L8,9.4l2.6,2.6L8,14.6L9.4,16l2.6-2.6l2.6,2.6l1.4-1.4L13.4,12L16,9.4L14.6,8z M12,2C6.5,2,2,6.5,2,12\n     s4.5,10,10,10s10-4.5,10-10S17.5,2,12,2z M12,20c-4.4,0-8-3.6-8-8s3.6-8,8-8s8,3.6,8,8S16.4,20,12,20z\"/>\n   </svg>";
    var SUCCESS_ICON = "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n   <svg version=\"1.1\" id=\"Layer_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n    viewBox=\"0 0 24 24\" style=\"enable-background:new 0 0 24 24;\" xml:space=\"preserve\">\n    <path d=\"M9,16.2L4.8,12l-1.4,1.4L9,19L21,7l-1.4-1.4L9,16.2z\"/>\n   </svg>";
    var AlertMethods = (function () {
        function AlertMethods(template, i18n) {
            this.template = template;
            this.i18n = i18n;
        }
        AlertMethods.prototype.icon = function (t) {
            switch (t) {
                case las_update_1.DisplayType.SUCCESS:
                    return "<div class=\"las-toast__icon\">" + SUCCESS_ICON + "</div>";
                case las_update_1.DisplayType.ERROR:
                    return "<div class=\"las-toast__icon\">" + ERROR_ICON + "</div>";
                case las_update_1.DisplayType.LOADING:
                    return "<div class=\"las-toast__icon\">" + LOADING_ICON + "</div>";
                default:
                    return '';
            }
        };
        AlertMethods.prototype.show = function (config) {
            var message = config.message, closeOn = config.closeOn, delay = config.delay, closable = config.closable, _a = config.type, type = _a === void 0 ? las_update_1.DisplayType.INFO : _a;
            var t = las_update_1.DisplayType[type].toLowerCase();
            var icon = this.icon(type);
            var d = this.template.build({
                closeOn: closeOn, delay: delay,
                template: "\n        <div class=\"las-toast is-" + t + " " + (closable ? 'is-closable' : '') + "\">\n          <button action=\"close\" class=\"las-icon-button las-toast__close-handler\">&times;</button>\n          " + icon + "\n          <div class=\"las-toast__content\">\n            <p>" + message + "</p>\n          </div>\n        </div>\n      "
            });
            return d;
        };
        AlertMethods.prototype.error = function (message) {
            if (message instanceof XMLHttpRequest) {
                var _a = message, response = _a.response, url = _a.url, method = _a.method, status_1 = _a.status;
                try {
                    var error = JSON.parse(response);
                    message = "" + error.reason;
                }
                catch (e) {
                    message = "[" + status_1 + "] " + method + " " + url;
                }
            }
            else if (message instanceof las_update_1.BematechError) {
                return this.showBematechError();
            }
            else if (message instanceof Error) {
                console.error(message.stack);
                message = message.toString();
            }
            else if (message instanceof las_update_1.UpdateCicleError) {
                message = this.i18n.t('las.update-error');
            }
            else if (message instanceof las_update_1.Err) {
                message = message.message;
            }
            return this.show({
                message: message,
                delay: 0,
                closable: true,
                type: las_update_1.DisplayType.ERROR
            });
        };
        AlertMethods.prototype.success = function (message) {
            return this.show({
                message: message,
                delay: 0,
                closable: true,
                closeOn: 5000,
                type: las_update_1.DisplayType.SUCCESS
            });
        };
        AlertMethods.prototype.installing = function (service) {
            return this.show({
                delay: DEFAULT_DELAY,
                message: this.i18n.t('las.soul-template.installing', { service: service.release }),
                type: las_update_1.DisplayType.LOADING
            });
        };
        AlertMethods.prototype.starting = function (service) {
            return this.show({
                delay: DEFAULT_DELAY,
                message: this.i18n.t('las.soul-template.starting', { service: service.release }),
                type: las_update_1.DisplayType.LOADING
            });
        };
        AlertMethods.prototype.updating = function (delay) {
            return this.template.build({
                delay: delay,
                template: "\n        <div class=\"las-display\">\n          <div class=\"las-display__container\">\n            <div class=\"las-display__icon\">" + LOADING_ICON + "</div>\n            <div class=\"las-display__wrapper\">\n              <h1 class=\"las-display__title\" i18n=\"las.updating.title\"></h1>\n              <h3 class=\"las-display__content\" i18n=\"las.updating.content\"></h3>\n            </div>\n          </div>\n        </div>\n      "
            });
        };
        AlertMethods.prototype.searching = function (delay) {
            return this.template.build({
                delay: delay,
                template: "\n        <div class=\"las-display\">\n          <div class=\"las-display__container\">\n            <div class=\"las-display__icon\">" + LOADING_ICON + "</div>\n            <div class=\"las-display__wrapper\">\n              <h1 class=\"las-display__title\" i18n=\"las.searching.title\"></h1>\n              <h3 class=\"las-display__content\" i18n=\"las.searching.content\"></h3>\n            </div>\n          </div>\n        </div>\n      "
            });
        };
        AlertMethods.prototype.showBematechError = function (delay) {
            var link = las_update_1.BrowserUtils.getPath('las-bematech') + "/bin/BemaDP32.ini";
            var text = this.i18n.t('las.bematech.error.link');
            var anchor = "<a href=\"" + link + "\" target=\"_blank\" download>" + text + "</a>";
            var content = this.i18n.t('las.bematech.error.content', {
                link: anchor
            });
            return this.template.build({
                delay: delay,
                template: "\n        <div class=\"las-display\">\n          <div class=\"las-display__container\">\n            <div class=\"las-display__icon\">" + BEMATECH_ERROR + "</div>\n            <h1 class=\"las-display__title\" i18n=\"las.bematech.error.title\"></h1>\n            <h3 class=\"las-display__content\">" + content + "</h3>\n            <div class=\"las-display__actions\">\n              <button class=\"las-button\" i18n=\"las.bematech.error.back\" action=\"close\"></button>\n            </div>\n          </div>\n        </div>\n      "
            });
        };
        return AlertMethods;
    }());
    exports.AlertMethods = AlertMethods;
});

//# sourceMappingURL=alert-methods.js.map
