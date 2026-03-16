define(["require", "exports", "las-update"], function (require, exports, las_update_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var Display = (function () {
        function Display(template, scope) {
            if (scope === void 0) { scope = {}; }
            var _this = this;
            this.listeners = new Map();
            this.element = this.build(template, scope);
            this.element.addEventListener("click", function (event) {
                var target = event.target;
                var action = target.getAttribute('action');
                if (action) {
                    if (action === 'close') {
                        _this.close();
                    }
                    else {
                        var int = +action;
                        _this.fireEvent(isNaN(int) ? action : int);
                    }
                }
            });
        }
        Display.prototype.build = function (template, scope) {
            var temp = document.createElement('div');
            temp.innerHTML = template;
            if (temp.children.length !== 1) {
                throw new las_update_1.InvalidTemplateError();
            }
            var element = temp.children[0];
            try {
                this.runIf(element, scope);
                this.runSwitch(element, scope);
            }
            catch (e) {
                console.log(e);
            }
            return element;
        };
        Display.prototype.runSwitch = function (element, scope) {
            Array.from(element.querySelectorAll('[switch]')).forEach(function (current) {
                var value = scope[current.getAttribute('switch')];
                var caseElement = current.querySelector("[switch-case=\"" + value + "\"]") ||
                    current.querySelector('[switch-default]');
                if (caseElement) {
                    Array.from(current.children)
                        .filter(function (c) { return c !== caseElement; })
                        .forEach(function (c) { return current.removeChild(c); });
                }
            });
        };
        Display.prototype.runIf = function (element, scope) {
            Array.from(element.querySelectorAll('[if]')).forEach(function (child) {
                var remove;
                try {
                    var js = child.getAttribute('if');
                    remove = !myEval(js, scope);
                }
                catch (e) {
                    console.error(e);
                    remove = true;
                }
                if (remove) {
                    child.parentNode.removeChild(child);
                }
            });
        };
        Display.prototype.on = function (e, callback) {
            var current = this.listeners.get(e);
            if (!current) {
                this.listeners.set(e, current = []);
            }
            current.push(callback);
        };
        Display.prototype.close = function () {
            this.fireEvent('close');
        };
        Display.prototype.fireEvent = function (e) {
            (this.listeners.get(e) || []).forEach(function (listener) { return listener(); });
        };
        return Display;
    }());
    exports.Display = Display;
    function myEval(somestring, context) {
        return new Function('expression', 'context', 'with(context){return eval(expression)}')(somestring, context);
    }
});

//# sourceMappingURL=display.js.map
