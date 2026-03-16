define(["require", "exports", "./error/error", "./utils/uuid-utils", "./template/index", "./context", "./i18n/i18n"], function (require, exports, error_1, uuid_utils_1, index_1, context_1, i18n_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var LasConfigurationSyntax = /** @class */ (function () {
        function LasConfigurationSyntax() {
        }
        LasConfigurationSyntax.prototype.withAutoStartServices = function (autoStartSerivices) {
            this.autoStartServices = autoStartSerivices;
            return this;
        };
        LasConfigurationSyntax.prototype.withServices = function () {
            var services = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                services[_i] = arguments[_i];
            }
            this.services = services;
            return this;
        };
        LasConfigurationSyntax.prototype.withTemplate = function (reporter) {
            this.reporter = reporter;
            return this;
        };
        LasConfigurationSyntax.prototype.withLanguage = function (language) {
            this.language = (typeof language === 'function') ? language() : language;
            return this;
        };
        LasConfigurationSyntax.prototype.withUUIDFactory = function (factory) {
            var uuid = factory();
            if (!uuid || !uuid_utils_1.UUIDUtils.test(uuid)) {
                throw new error_1.UnsupportedOperationError('invalid uuid');
            }
            this.uuid = uuid;
            return this;
        };
        LasConfigurationSyntax.prototype.withDefaults = function () {
            var _this = this;
            this
                .withAutoStartServices(true)
                .withTemplate(index_1.HiddenReporter)
                .withLanguage(function () { return _this.getLanguage(); })
                .withUUIDFactory(function () { return _this.getUUID(); });
            return this;
        };
        LasConfigurationSyntax.prototype.getLanguage = function () {
            var def = i18n_1.I18N.avaliable[0];
            var nav = navigator;
            if (nav && nav.languages) {
                return nav.languages.find(function (item) { return i18n_1.I18N.avaliable.indexOf(item) !== -1; }) || def;
            }
            return def;
        };
        LasConfigurationSyntax.prototype.getUUID = function () {
            var storage = context_1.context.get(context_1.Types.Storage);
            var UUID_KEY = 'las-uuid';
            var uuid = storage.get(UUID_KEY);
            if (!uuid) {
                storage.set(UUID_KEY, uuid = uuid_utils_1.UUIDUtils.generate());
            }
            return uuid;
        };
        return LasConfigurationSyntax;
    }());
    exports.LasConfigurationSyntax = LasConfigurationSyntax;
});

//# sourceMappingURL=las-configuration.js.map
