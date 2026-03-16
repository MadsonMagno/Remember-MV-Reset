export declare enum Comparison {
    GREATER = 1,
    LOWER = -1,
    EQUALS = 1,
}
export declare class SemverUtils {
    static version(release: string): string;
    static compare(r1: string, r2: string): Comparison;
}
