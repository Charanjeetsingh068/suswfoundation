import { Suspense, useEffect, type ComponentType } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import PageMotion from './components/layout/PageMotion';
import { policies } from './data/policies';

export type Pages = Record<
  | 'Home' | 'About' | 'Athletics' | 'Cricket' | 'Events' | 'EventDetail' | 'Register' | 'Results'
  | 'GetInvolved' | 'Media' | 'NewsDetail' | 'Contact' | 'PolicyPage' | 'NotFound',
  ComponentType
>;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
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
          <Route path="/athletics" element={<P.Athletics />} />
          <Route path="/cricket" element={<P.Cricket />} />
          <Route path="/events" element={<P.Events />} />
          <Route path="/events/:slug" element={<P.EventDetail />} />
          <Route path="/register" element={<P.Register />} />
          <Route path="/results" element={<P.Results />} />
          <Route path="/get-involved" element={<P.GetInvolved />} />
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
