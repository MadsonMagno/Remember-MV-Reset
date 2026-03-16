define(["require", "exports", "tslib"], function (require, exports, tslib_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var Err = /** @class */ (function () {
        function Err(message) {
            this.message = message;
        }
        return Err;
    }());
    exports.Err = Err;
    var UnsupportedOperationalSystemError = /** @class */ (function (_super) {
        tslib_1.__extends(UnsupportedOperationalSystemError, _super);
        function UnsupportedOperationalSystemError() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return UnsupportedOperationalSystemError;
    }(Err));
    exports.UnsupportedOperationalSystemError = UnsupportedOperationalSystemError;
    var UnsupportedOperationError = /** @class */ (function (_super) {
        tslib_1.__extends(UnsupportedOperationError, _super);
        function UnsupportedOperationError() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return UnsupportedOperationError;
    }(Err));
    exports.UnsupportedOperationError = UnsupportedOperationError;
    var UnavailableServiceError = /** @class */ (function (_super) {
        tslib_1.__extends(UnavailableServiceError, _super);
        function UnavailableServiceError(_a) {
            var release = _a.release;
            return _super.call(this, release) || this;
        }
        return UnavailableServiceError;
    }(Err));
    exports.UnavailableServiceError = UnavailableServiceError;
    var InvalidTemplateError = /** @class */ (function (_super) {
        tslib_1.__extends(InvalidTemplateError, _super);
        function InvalidTemplateError() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return InvalidTemplateError;
    }(Err));
    exports.InvalidTemplateError = InvalidTemplateError;
    var NotFoundError = /** @class */ (function (_super) {
        tslib_1.__extends(NotFoundError, _super);
        function NotFoundError() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return NotFoundError;
    }(Err));
    exports.NotFoundError = NotFoundError;
    /**
     * Erro emitido quando a atualiação do las-update-installer entra em loop
     */
    var UpdateCicleError = /** @class */ (function (_super) {
        tslib_1.__extends(UpdateCicleError, _super);
        function UpdateCicleError() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return UpdateCicleError;
    }(Err));
    exports.UpdateCicleError = UpdateCicleError;
    /**
     * FIXME Adicionar {las.reporter.register.error} para que os próprios módulos
     * tratem seus erros e, então, remover este erro.
     */
    var BematechError = /** @class */ (function (_super) {
        tslib_1.__extends(BematechError, _super);
        function BematechError() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return BematechError;
    }(Err));
    exports.BematechError = BematechError;
});

//# sourceMappingURL=error.js.map
