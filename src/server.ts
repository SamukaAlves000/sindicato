import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import bootstrap from './main.server';
import { renderApplication } from '@angular/platform-server';

export function app(): express.Express {
  const server = express();
  const serverDistFolder = dirname(fileURLToPath(import.meta.url));
  const browserDistFolder = resolve(serverDistFolder, '../browser');

  server.set('view engine', 'html');
  server.set('views', browserDistFolder);

  server.use(express.static(browserDistFolder, {
    maxAge: '1y',
    index: 'index.html',
  }));

  // Use server.use for rendering Angular to avoid route extraction complexity in Express 5
  server.use((req, res, next) => {
    // Skip static files (they are handled by express.static middleware above)
    // But express.static 'next()' if not found.
    
    const { protocol, originalUrl, headers } = req;
    const url = `${protocol}://${headers.host}${originalUrl}`;

    renderApplication(bootstrap, {
      document: '<app-root></app-root>',
      url,
      // @ts-ignore
      allowedHosts: [headers.host],
    })
    .then((html: string) => res.send(html))
    .catch((err: any) => next(err));
  });

  return server;
}

export const reqHandler = app();

function run(): void {
  const port = process.env['PORT'] || 4000;
  const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

if (process.env['PORT'] || !process.env['NG_SERVER_ENTRY']) {
  run();
}
