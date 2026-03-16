function defineRoute<T = undefined>(
    resolver: T extends undefined ? () => string : (params: T) => string
) {
    return resolver;
}

export const home = defineRoute(() => '/');
export const blog = defineRoute(() => '/blog');
export const vehicule = defineRoute<{ id: string }>((params) => `/vehicule/${params.id}`);
export const unused = defineRoute(() => '/unused');
export const multiSlug = defineRoute<{ slug1: string, slug2: string }>((params) => `/tata/${params.slug1}/toto/${params.slug2}`);
