define(["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    /**
     * Classe estática que obtém métodos utilitários relacionados à `uuid`
     */
    var UUIDUtils = /** @class */ (function () {
        function UUIDUtils() {
        }
        /**
         * Cria um novo `uuid` randômico
         *
         * @return {string}
         *    Retorna um novo `uuid`
         */
        UUIDUtils.generate = function () {
            function rand(length) {
                if (length === void 0) { length = 4; }
                return ((1 + Math.random()) * 0x10000 | 0).toString(16).substring(5 - length);
            }
            function randblock(n) {
                var r = "";
                for (var i = 0; i < n; i++) {
                    r += rand(4);
                }
                return r;
            }
            return randblock(2) + "-" + rand(4) + "-4" + rand(3) + "-a" + rand(3) + "-" + randblock(3);
        };
        /**
         * Verifica a `string` corresponde à um `uuid`
         *
         * @param {string} uuid
         *    String a ser testada
         *
         * @return {boolean}
         *    Retorna `true` caso a string seja um `uuid`
         */
        UUIDUtils.test = function (uuid) {
            return uuid && !!uuid.match(this.REGEXP);
        };
        UUIDUtils.REGEXP = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
        return UUIDUtils;
    }());
    exports.UUIDUtils = UUIDUtils;
});

//# sourceMappingURL=uuid-utils.js.map
