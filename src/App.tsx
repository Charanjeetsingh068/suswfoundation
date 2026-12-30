import { Suspense, useEffect, useRef, type ComponentType } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import PageMotion from './components/layout/PageMotion';
import { policies } from './data/policies';

export type Pages = Record<
  | 'Home' | 'About' | 'Athletics' | 'Cricket' | 'Events' | 'EventDetail' | 'Register' | 'Results'
  | 'Services' | 'GetInvolved' | 'Gallery' | 'Media' | 'NewsDetail' | 'Contact' | 'PolicyPage' | 'NotFound',
  ComponentType
>;

function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const shown = useRef('');
  useEffect(() => {
    const samePage = shown.current === pathname;
    shown.current = pathname;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = samePage && !calm ? 'smooth' : 'instant';
    // A link such as /services#coaching goes to that part. The page may still be loading, so look for a moment.
    if (!hash) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    let tries = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior });
      if (target || ++tries > 40) window.clearInterval(timer);
    }, 50);
    return () => window.clearInterval(timer);
  }, [pathname, hash, key]);
  return null;
}

export default function App({ pages: P }: { pages: Pages }) {
  return (
    <Layout>
      <ScrollToTop />
      <Suspense fallback={<div className="page-loading" />}>
        <PageMotion />
        <Routes>
          <Route path="/" element={<P.Home />} />
          <Route path="/about" element={<P.About />} />
          <Route path="/services" element={<P.Services />} />
          <Route path="/athletics" element={<P.Athletics />} />
          <Route path="/cricket" element={<P.Cricket />} />
          <Route path="/events" element={<P.Events />} />
          <Route path="/events/:slug" element={<P.EventDetail />} />
          <Route path="/register" element={<P.Register />} />
          <Route path="/results" element={<P.Results />} />
          <Route path="/get-involved" element={<P.GetInvolved />} />
          <Route path="/gallery" element={<P.Gallery />} />
          <Route path="/media" element={<P.Media />} />
          <Route path="/news/:slug" element={<P.NewsDetail />} />
          <Route path="/contact" element={<P.Contact />} />
          {policies.map(({ slug }) => <Route key={slug} path={`/${slug}`} element={<P.PolicyPage />} />)}
          <Route path="*" element={<P.NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
