import { IServiceMetadata } from '../interfaces/service-metadata';
export declare class Err {
    readonly message: string;
    constructor(message?: string);
}
export declare class UnsupportedOperationalSystemError extends Err {
}
export declare class UnsupportedOperationError extends Err {
}
export declare class UnavailableServiceError extends Err {
    constructor({release}: IServiceMetadata);
}
export declare class InvalidTemplateError extends Err {
}
export declare class NotFoundError extends Err {
}
/**
 * Erro emitido quando a atualiação do las-update-installer entra em loop
 */
export declare class UpdateCicleError extends Err {
}
/**
 * FIXME Adicionar {las.reporter.register.error} para que os próprios módulos
 * tratem seus erros e, então, remover este erro.
 */
export declare class BematechError extends Err {
}
