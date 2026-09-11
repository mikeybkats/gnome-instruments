/**
 * Extract the union of values from a `const` object.
 * Mirrors the `ValuesOf` helper in Fluent UI Web Components.
 */
export type ValuesOf<T> = T[keyof T];
