define(["require", "exports", "tslib", "js-cookie", "../context"], function (require, exports, tslib_1, Cookies, context_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    /**
     * Classe utilizada para armazenar valores em cookie
     */
    var CookieStorage = /** @class */ (function () {
        function CookieStorage() {
        }
        CookieStorage_1 = CookieStorage;
        /**
         * Armazena, em cookie, o `value` em cookie com a chave representada por `key`
         *
         * @param {string} key
         *    Chave em que o `value` será armazenado
         *
         * @param {any} value
         *    Valor que será armazenado em cookie
         *
         * @return {this}
         */
        CookieStorage.prototype.set = function (key, value) {
            Cookies.set(key, value);
            return this;
        };
        /**
         * Obtém um valor previamente armazenado
         *
         * @param {string} key
         *    Chave em que o valor foi armazenado
         *
         * @return {any}
         *    Valor obtido do cookie
         */
        CookieStorage.prototype.get = function (key) {
            return Cookies.get(key);
        };
        /**
         * Remove, do cookie, o valor representado pela chave informada
         *
         * @param {string} key
         *    Chave em que o valor foi armazenado
         *
         * @return {this}
         */
        CookieStorage.prototype.delete = function (key) {
            Cookies.remove(key);
            return this;
        };
        /**
         * Como a classe segue o padrão de projeto `Singleton` este método deve ser
         * utilizado para obter uma instância da classe
         */
        CookieStorage.getInstance = function () {
            if (!CookieStorage_1.instance) {
                CookieStorage_1.instance = new CookieStorage_1();
            }
            return CookieStorage_1.instance;
        };
        CookieStorage.instance = null;
        CookieStorage = CookieStorage_1 = tslib_1.__decorate([
            context_1.injectable()
        ], CookieStorage);
        return CookieStorage;
        var CookieStorage_1;
    }());
    exports.CookieStorage = CookieStorage;
});

//# sourceMappingURL=cookie-storage.js.map
