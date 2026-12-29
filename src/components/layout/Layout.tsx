import type { ReactNode } from 'react';
import TopBar from './TopBar';
import { useSmoothWheel } from '../../hooks/useSmoothWheel';
import FloatingActions from './FloatingActions';
import Footer from './Footer';
import Header from './Header';

export default function Layout({ children }: { children: ReactNode }) {
  useSmoothWheel();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <TopBar />
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
      <FloatingActions />
    </>
  );
}
