/** "/" locally, "/repository-name/" on GitHub Pages. */
const BASE = import.meta.env.BASE_URL;

export const route = `/${location.pathname.slice(BASE.length)}`.replace(/\/$/, '');
export const menuPath = (table?: number | null) => `${BASE}menu${table ? `?table=${table}` : ''}`;
export const kitchenPath = `${BASE}cuisine`;
export const isFramed = window.self !== window.top;
