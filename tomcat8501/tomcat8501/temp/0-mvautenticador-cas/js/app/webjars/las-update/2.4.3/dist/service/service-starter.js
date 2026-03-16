define(["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    /**
     * Classe reponstável por inicializar um serviço na máquina do cliente
     */
    var ServiceStarter = /** @class */ (function () {
        /**
         * @param {ServiceMetadata} metadata Dados básicos do serviço
         * @param {Orchestration} orchestration Serviço responsável por orquestrar todos os demais
         */
        function ServiceStarter(metadata, orchestration) {
            this.metadata = metadata;
            this.orchestration = orchestration;
        }
        ServiceStarter.prototype.info = function () {
            return this.orchestration.info(this.metadata);
        };
        /**
         * Instala o serviço, mas não o inicializa
         * @return {Promise<ServiceInfo>} Retorna o estado do serviço após a instalação
         */
        ServiceStarter.prototype.install = function () {
            var _this = this;
            if (!this._install) {
                this._install = this.info()
                    .then(function (response) {
                    switch (response.status) {
                        case 'STARTED':
                        case 'STOPED':
                            return response;
                        default:
                            return _this.orchestration.install(_this.metadata);
                    }
                });
            }
            return this._install;
        };
        /**
         * Método responável por startar um serviço independente do seu estado atual.
         * @return {ServiceInfo} Retorna o estado do serviço após a instalação
         */
        ServiceStarter.prototype.start = function () {
            var _this = this;
            return this.info()
                .then(function (response) {
                switch (response.status) {
                    case 'STARTED':
                        return response;
                    case 'STOPED':
                        return _this.orchestration.start(_this.metadata);
                    default:
                        return _this.install()
                            .then(function () { return _this.orchestration.start(_this.metadata); });
                }
            });
        };
        return ServiceStarter;
    }());
    exports.ServiceStarter = ServiceStarter;
});

//# sourceMappingURL=service-starter.js.map
