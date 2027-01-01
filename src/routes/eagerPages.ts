/** All pages at once: used to make the ready HTML files and in tests. */
import type { Pages } from '../App';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import Athletics from '../pages/Athletics';
import Cricket from '../pages/Cricket';
import Events from '../pages/Events';
import EventDetail from '../pages/EventDetail';
import Register from '../pages/Register';
import Faq from '../pages/Faq';
import GetInvolved from '../pages/GetInvolved';
import Gallery from '../pages/Gallery';
import Blogs from '../pages/Blogs';
import BlogDetail from '../pages/BlogDetail';
import Contact from '../pages/Contact';
import PolicyPage from '../pages/PolicyPage';
import NotFound from '../pages/NotFound';

export const eagerPages: Pages = { Home, About, Services, Athletics, Cricket, Events, EventDetail, Register, Faq, GetInvolved, Gallery, Blogs, BlogDetail, Contact, PolicyPage, NotFound };
