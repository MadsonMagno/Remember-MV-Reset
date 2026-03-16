define(["require", "exports", "../error/error"], function (require, exports, error_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var OperationalSystem;
    (function (OperationalSystem) {
        OperationalSystem[OperationalSystem["Windows"] = 0] = "Windows";
        OperationalSystem[OperationalSystem["MacOS"] = 1] = "MacOS";
        OperationalSystem[OperationalSystem["UNIX"] = 2] = "UNIX";
        OperationalSystem[OperationalSystem["Linux"] = 3] = "Linux";
        OperationalSystem[OperationalSystem["Unknown"] = 4] = "Unknown";
    })(OperationalSystem = exports.OperationalSystem || (exports.OperationalSystem = {}));
    var Browser;
    (function (Browser) {
        Browser[Browser["Opera"] = 0] = "Opera";
        Browser[Browser["Firefox"] = 1] = "Firefox";
        Browser[Browser["Safari"] = 2] = "Safari";
        Browser[Browser["Chrome"] = 3] = "Chrome";
        Browser[Browser["IE"] = 4] = "IE";
        Browser[Browser["Edge"] = 5] = "Edge";
        Browser[Browser["Blink"] = 6] = "Blink";
        Browser[Browser["Unknown"] = 7] = "Unknown";
    })(Browser = exports.Browser || (exports.Browser = {}));
    var OSS = [
        { type: OperationalSystem.Windows, test: /^Win/g },
        { type: OperationalSystem.MacOS, test: /^Mac/g },
        { type: OperationalSystem.UNIX, test: /^X11/g },
        { type: OperationalSystem.Linux, test: /^Linux/g }
    ];
    /**
     * Classe estática que possui métodos utilitários que obtém dados do `Browser`
     */
    var BrowserUtils = /** @class */ (function () {
        function BrowserUtils() {
        }
        /**
         * Obtém qual o sistema operacional que o browser está aberto
         *
         * @param {string} platform = navigator.platform
         *    Parâmetro `navigator.platform` fornecido pelo browser
         *
         * @return {OperationSystem} sistema operacional do usuário
         */
        BrowserUtils.getOperationalSystem = function (platform) {
            if (platform === void 0) { platform = navigator.platform; }
            var os = OSS.find(function (_a) {
                var test = _a.test;
                return platform.match(test) !== null;
            });
            return os ? os.type : OperationalSystem.Unknown;
        };
        /**
         * Abre uma url qualquer, em um iframe escondido
         *
         * @param  {string} url Endereço que será aberto no `iframe`
         * @return {HTMLIFrameElement}
         */
        BrowserUtils.createIFrame = function (url) {
            var iframe = document.createElement('iframe');
            iframe.src = url;
            iframe.style.display = 'none';
            document.body.appendChild(iframe);
            setTimeout(function () { return document.body.removeChild(iframe); }, 1000);
            return iframe;
        };
        /**
         * Obtém quem o browser que está aberto
         *
         * @return {Browser} browser aberto
         */
        BrowserUtils.getBrowser = function () {
            var global = window;
            if ((!!global.opr && !!global.opr.addons) || !!global.opera || navigator.userAgent.indexOf(' OPR/') >= 0) {
                return Browser.Opera;
            }
            if (typeof global.InstallTrigger !== 'undefined') {
                return Browser.Firefox;
            }
            if (Object.prototype.toString.call(global.HTMLElement).indexOf('Constructor') > 0) {
                return Browser.Safari;
            }
            if ( /*@cc_on!@*/false || !!global.document.documentMode) {
                return Browser.IE;
            }
            if (!!global.StyleMedia) {
                return Browser.Edge;
            }
            if (!!global.chrome && !!global.chrome.webstore) {
                return Browser.Chrome;
            }
            if (!!global.CSS) {
                return Browser.Blink;
            }
            return Browser.Unknown;
        };
        BrowserUtils.getPath = function (mod) {
            var System = window.System;
            var requirejs = window.requirejs;
            var path;
            if (System) {
                path = System.normalizeSync(mod);
            }
            else if (requirejs) {
                path = requirejs.toUrl(mod);
            }
            else {
                throw new error_1.UnsupportedOperationError();
            }
            return BrowserUtils.parsePath(mod, path);
        };
        BrowserUtils.parsePath = function (module, path) {
            var name = module.indexOf('/') === -1 ? "/" + module : module.match(/.+(\/[^\/]+)$/)[1];
            var filenameRegexp = /(\/[^\/]+)\.\w+$/g;
            var pathRegexp = /\/[^\/]+$/g;
            var argsRegexp = /\?[^\?]+$/g;
            var r = path
                .replace(filenameRegexp, function (_, filename) { return filename; })
                .replace(argsRegexp, '')
                .replace(pathRegexp, function (match) { return match.startsWith(name) ? match : ''; });
            return r;
        };
        BrowserUtils.getExtension = function (os) {
            if (os === void 0) { os = this.getOperationalSystem(); }
            switch (os) {
                case OperationalSystem.Windows:
                    return 'exe';
                case OperationalSystem.Linux:
                    return 'sh';
                default:
                    throw new error_1.UnsupportedOperationError('unknow extension');
            }
        };
        BrowserUtils.encodeParams = function (params) {
            return Object.keys(params)
                .reduce(function (old, param) {
                if (params[param] === undefined) {
                    return old;
                }
                var value = encodeURIComponent(params[param]);
                var current = param + "=" + value;
                return old ? old + "&" + current : current;
            }, '');
        };
        BrowserUtils.isSupported = function () {
            return window.btoa !== undefined && window.atob !== undefined;
        };
        return BrowserUtils;
    }());
    exports.BrowserUtils = BrowserUtils;
});

//# sourceMappingURL=browser-utils.js.map
