// The 404 document is needed in two places: nginx serves it from the live web
// root (`error_page 404 /404.html`) and the local test server returns it from
// `app.notFound`. Both sides opt in to cross-document view transitions so a
// navigation to a missing page cannot abort the transition either.
export const notFoundDocument = `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>Not Found</title><link rel="icon" type="image/svg+xml" href="/cdn/media/ico/favicon.svg"><link rel="shortcut icon" href="/cdn/media/ico/favicon.ico"><style>@media (prefers-reduced-motion: no-preference){@view-transition{navigation:auto}}</style></head><body>Not Found</body></html>`;
