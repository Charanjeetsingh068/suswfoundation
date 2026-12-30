import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { eagerPages } from './routes/eagerPages';

export { allPaths } from './data/seo';
export { samples } from './data/gallery';
export { site } from './data/site';
export { buildRobots, buildSitemap } from './utils/sitemap';

export function render(path: string) {
  const base = import.meta.env.BASE_URL;
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={context}>
        <StaticRouter basename={base} location={base.replace(/\/$/, '') + path}>
          <App pages={eagerPages} />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  );
  const { helmet } = context;
  const head = helmet ? [helmet.title, helmet.meta, helmet.link, helmet.script].map(String).join('') : '';
  return { html, head };
}
