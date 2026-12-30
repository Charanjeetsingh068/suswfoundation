/** Each page is downloaded only when it is opened. */
import { lazy } from 'react';
import type { Pages } from '../App';

export const lazyPages: Pages = {
  Home: lazy(() => import('../pages/Home')),
  About: lazy(() => import('../pages/About')),
  Services: lazy(() => import('../pages/Services')),
  Athletics: lazy(() => import('../pages/Athletics')),
  Cricket: lazy(() => import('../pages/Cricket')),
  Events: lazy(() => import('../pages/Events')),
  EventDetail: lazy(() => import('../pages/EventDetail')),
  Register: lazy(() => import('../pages/Register')),
  Results: lazy(() => import('../pages/Results')),
  GetInvolved: lazy(() => import('../pages/GetInvolved')),
  Gallery: lazy(() => import('../pages/Gallery')),
  Media: lazy(() => import('../pages/Media')),
  NewsDetail: lazy(() => import('../pages/NewsDetail')),
  Contact: lazy(() => import('../pages/Contact')),
  PolicyPage: lazy(() => import('../pages/PolicyPage')),
  NotFound: lazy(() => import('../pages/NotFound')),
};
