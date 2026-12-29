/** "/cricket/" -> "/cricket", the form used in our data files. */
export const trimSlash = (path: string) => path.replace(/(.)\/+$/, '$1');
/** "/cricket" -> "/cricket/", the public address: each page is a folder with an index.html. */
export const publicPath = (path: string) => (path.endsWith('/') ? path : `${path}/`);
