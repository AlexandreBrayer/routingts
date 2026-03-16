import { home, blog, vehicule, multiSlug } from "./router";  

const homeUrl = home();
console.log(homeUrl); // Output: '/'

const blogUrl = blog();
console.log(blogUrl); // Output: '/blog'

const vehiculeUrl = vehicule({ id: '123' });
console.log(vehiculeUrl); // Output: '/vehicule/123'

const multiSlugUrl = multiSlug({ slug1: 'foo', slug2: 'bar' });
console.log(multiSlugUrl); // Output: '/tata/foo/toto/bar'