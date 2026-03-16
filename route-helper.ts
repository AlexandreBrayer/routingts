// Helper function shared across all route files
export function defineRoute<T = undefined>(
    resolver: T extends undefined ? () => string : (params: T) => string
) {
    return resolver;
}
