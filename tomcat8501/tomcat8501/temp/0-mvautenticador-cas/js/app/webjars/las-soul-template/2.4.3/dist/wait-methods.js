define(["require", "exports", "las-update", "./svg"], function (require, exports, las_update_1, svg_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var DefaultEvents;
    (function (DefaultEvents) {
        DefaultEvents[DefaultEvents["CONTINUE"] = 0] = "CONTINUE";
    })(DefaultEvents || (DefaultEvents = {}));
    ;
    var WaitMethods = (function () {
        function WaitMethods(template) {
            this.template = template;
        }
        WaitMethods.prototype.userChoice = function () {
            var browser = las_update_1.BrowserUtils.getBrowser();
            var display = this.template.build({
                template: "\n        <div class=\"las-display\">\n          <div class=\"las-display__container las-userchoice\">\n            <div class=\"las-display__icon\">" + svg_1.USER_CHOICE + "</div>\n            <div class=\"las-display__wrapper\">\n              <h1 class=\"las-display__title\" i18n=\"las.user-choice.title\"></h1>\n              <div class=\"las-display__actions\">\n                <div>\n                  <button class=\"las-button-primary\" action=\"" + las_update_1.UserChoice.RETRY + "\" i18n=\"las.user-choice.retry\"></button>\n                </div>\n                <div>\n                  <button class=\"las-button-secondary\" action=\"" + las_update_1.UserChoice.DOWNLOAD + "\" i18n=\"las.user-choice.download\"></button>\n                  <button class=\"las-button-secondary\" action=\"help\" i18n=\"las.user-choice.show-help\"></button>\n                </div>\n              </div>\n            </div>\n            <div class=\"help-wrapper\">\n              <h1 class=\"las-display__title\" i18n=\"las.user-choice.help.title\"></h1>\n              <p class=\"las-display__content\" i18n=\"las.user-choice.help.content-1\"></p>\n              <p class=\"las-display__content\" i18n=\"las.user-choice.help.content-2\"></p>\n              <p class=\"las-display__content\" i18n=\"las.user-choice.help.content-3\"></p>\n              <p class=\"las-display__footer\" i18n=\"las.user-choice.help.content-4\"></p>\n            </div>\n          </div>\n        </div>\n      "
            }, {
                browser: las_update_1.Browser[browser].toUpperCase()
            });
            return new Promise(function (resolve) {
                display.on('help', function () {
                    var element = display.element;
                    var helpSize = document.querySelector('.help-wrapper').clientHeight;
                    var userChoice = element.querySelector(".las-userchoice");
                    userChoice.classList.add('shown-help');
                    userChoice.style.transform = "translateY(-" + helpSize + "px)";
                    element.classList.add('enable-help');
                });
                [las_update_1.UserChoice.DOWNLOAD, las_update_1.UserChoice.RETRY]
                    .forEach(function (choice) { return display.on(choice, function () {
                    resolve(choice);
                    display.close();
                }); });
            });
        };
        WaitMethods.prototype.userInstall = function () {
            var _this = this;
            return new Promise(function (resolve) {
                var display = _this.template.build({
                    template: "\n          <div class=\"las-display\">\n            <div class=\"las-display__container\">\n              <div class=\"las-display__icon\">\n\n              <svg version=\"1.1\" id=\"Camada_1\" xmlns:sketch=\"http://www.bohemiancoding.com/sketch/ns\"\n               xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" width=\"259.911px\"\n               height=\"221.224px\" viewBox=\"292.364 128.581 259.911 221.224\" enable-background=\"new 292.364 128.581 259.911 221.224\"\n               xml:space=\"preserve\">\n              <path sketch:type=\"MSShapeGroup\" d=\"M536.007,128.581v37.217H418.766l-25.073-37.217H536.007L536.007,128.581L536.007,128.581\n                L536.007,128.581z M292.364,349.804V128.581h79.809l34.431,51.128c1.661,2.465,4.429,3.947,7.411,3.947h138.259v166.148H292.364\n                L292.364,349.804L292.364,349.804L292.364,349.804z M411.624,281.956l-17.106-17.106c-3.485-3.485-9.13-3.498-12.628,0\n                c-3.485,3.485-3.485,9.143,0,12.628l38.667,38.667l38.667-38.667c3.484-3.485,3.484-9.143,0-12.628\n                c-3.486-3.485-9.143-3.485-12.629,0l-17.111,17.112v-57.541c0-4.929-3.982-8.93-8.929-8.93c-4.929,0-8.929,4-8.929,8.93V281.956\n                L411.624,281.956L411.624,281.956L411.624,281.956z\"/>\n              </svg>\n\n              </div>\n              <div class=\"las-display__wrapper\">\n                <h1 class=\"las-display__title\" i18n=\"las.confirm-install.title\"></h1>\n                <p class=\"las-display__content\" i18n=\"las.confirm-install.content\"></p>\n                <div class=\"las-display__actions\">\n                  <button class=\"las-button-primary\" action=\"" + DefaultEvents.CONTINUE + "\" i18n=\"las.confirm-install.continue\"></button>\n                </div>\n              </div>\n            </div>\n          </div>\n        "
                });
                display.on(DefaultEvents.CONTINUE, function () {
                    display.close();
                    resolve();
                });
            });
        };
        return WaitMethods;
    }());
    exports.WaitMethods = WaitMethods;
});

//# sourceMappingURL=wait-methods.js.map
