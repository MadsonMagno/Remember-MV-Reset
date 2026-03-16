define(["require", "exports", "tslib", "i18next", "../context"], function (require, exports, tslib_1, i18next, context_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var NAMESPACE = 'las';
    var avaliable = ['pt-BR', 'es'];
    var I18N = /** @class */ (function () {
        function I18N(lng) {
            this.lng = lng;
            this.i18n = i18next
                .createInstance()
                .init({
                lng: lng,
                load: 'currentOnly',
                ns: [NAMESPACE],
                fallbackLng: ''
            });
        }
        I18N_1 = I18N;
        I18N.prototype.t = function (key, context) {
            var o = Object.assign({
                ns: NAMESPACE,
                lng: this.lng
            }, context);
            return this.i18n.t(key, o);
        };
        I18N.prototype.addResources = function (lang, resource) {
            var _this = this;
            if (typeof lang === "string") {
                this.i18n.addResources(lang, NAMESPACE, I18N_1.parseResource(resource));
            }
            else {
                var resources_1 = lang;
                Object.keys(resources_1)
                    .forEach(function (lng) { return _this.addResources(lng, resources_1[lng]); });
            }
            return this;
        };
        I18N.parseResource = function (resource) {
            var r = {};
            Object
                .keys(resource)
                .forEach(function (key) { return r[key] = resource[key].replace(/\$\{([^\}]+)\}/g, function (_, content) { return "{{" + content + "}}"; }); });
            return r;
        };
        I18N.prototype.on = function (event, callback) {
            this.i18n.on(event, callback);
            return this;
        };
        I18N.avaliable = avaliable;
        I18N = I18N_1 = tslib_1.__decorate([
            context_1.injectable(),
            tslib_1.__param(0, context_1.inject(context_1.Types.Language)),
            tslib_1.__metadata("design:paramtypes", [String])
        ], I18N);
        return I18N;
        var I18N_1;
    }());
    exports.I18N = I18N;
});

//# sourceMappingURL=i18n.js.map
