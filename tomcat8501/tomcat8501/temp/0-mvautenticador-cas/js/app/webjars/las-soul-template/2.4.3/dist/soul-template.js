var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
define(["require", "exports", "las-update", "./display", "./wait-methods", "./alert-methods", "./messages", "./styles.css!"], function (require, exports, las_update_1, display_1, wait_methods_1, alert_methods_1, messages) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var ATTRIBUTE_REGEXP = /^i18n\-/g;
    var SoulTemplate = (function () {
        function SoulTemplate(i18n) {
            var _this = this;
            this.wait = new wait_methods_1.WaitMethods(this);
            this.alert = new alert_methods_1.AlertMethods(this, i18n);
            document.addEventListener('resize', function () { return _this.refreshSizes(); });
            var element = this.element = document.createElement('div');
            element.classList.add('las');
            document.body.appendChild(element);
            this.translator = i18n.addResources(messages);
        }
        ;
        SoulTemplate.prototype.build = function (_a, scope) {
            var _this = this;
            var template = _a.template, _b = _a.delay, delay = _b === void 0 ? 0 : _b, closeOn = _a.closeOn;
            var display = new display_1.Display(template, scope);
            var delayTimer = window.setTimeout(function () {
                var element = display.element;
                _this.translate(element);
                _this.element.appendChild(element);
                display.on('close', function () { return _this.element.removeChild(display.element); });
            }, delay);
            display.on('close', function () { return window.clearTimeout(delayTimer); });
            if (closeOn) {
                var closeDelay_1 = window.setTimeout(function () { return display.close(); }, closeOn);
                display.on('close', function () { return window.clearInterval(closeDelay_1); });
            }
            return display;
        };
        SoulTemplate.prototype.refreshSizes = function () {
        };
        SoulTemplate.prototype.translate = function (element) {
            var _this = this;
            Array.from(element.querySelectorAll('[i18n]'))
                .forEach(function (child) {
                var key = child.attributes.getNamedItem('i18n').value;
                var attributes = Array.from(child.attributes)
                    .filter(function (attribute) { return attribute.name.match(ATTRIBUTE_REGEXP); })
                    .reduce(function (ret, attribute) {
                    ret[attribute.name.replace(ATTRIBUTE_REGEXP, '')] = attribute.value;
                    return ret;
                }, {});
                child.innerHTML = _this.translator.t(key, attributes);
            });
        };
        return SoulTemplate;
    }());
    SoulTemplate = __decorate([
        las_update_1.injectable(),
        __param(0, las_update_1.inject(las_update_1.Types.I18N)),
        __metadata("design:paramtypes", [Object])
    ], SoulTemplate);
    exports.SoulTemplate = SoulTemplate;
});

//# sourceMappingURL=soul-template.js.map
