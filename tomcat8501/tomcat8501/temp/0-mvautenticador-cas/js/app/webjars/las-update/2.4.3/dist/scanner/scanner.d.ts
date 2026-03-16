export interface IScannerTest<T> {
    (item: T, index: number): Promise<boolean> | boolean;
}
export interface IScanner<T> {
    batch(size: number): this;
    /**
     * Retorna o primeiro elemento que passa no teste
     *
     * @example
     * let scanner = new Scanner([1, 2, 3, 4]);
     * scanner.find(item => item % 2)
     *  .then(found => console.log('find: %i', found));
     */
    find(test: IScannerTest<T>): Promise<T>;
}
export declare class Scanner<T> implements IScanner<T> {
    private data;
    private batchSize;
    constructor(data: T[]);
    batch(size: number): this;
    find(test: IScannerTest<T>): Promise<T>;
    private findRecursive(test, current);
}
