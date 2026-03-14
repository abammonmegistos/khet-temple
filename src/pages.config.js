/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import About from './pages/About';
import AcolyteApplication from './pages/AcolyteApplication';
import AcolyteDashboard from './pages/AcolyteDashboard';
import Bazaar from './pages/Bazaar';
import Clergy from './pages/Clergy';
import Contact from './pages/Contact';
import Discovrse from './pages/Discovrse';
import EventManager from './pages/EventManager';
import Events from './pages/Events';
import Home from './pages/Home';
import InitiationApplication from './pages/InitiationApplication';
import LiveGrimoire from './pages/LiveGrimoire';
import MagusDashboard from './pages/MagusDashboard';
import MemberDashboard from './pages/MemberDashboard';
import MobileApp from './pages/MobileApp';
import MobileDocuments from './pages/MobileDocuments';
import MobileEvents from './pages/MobileEvents';
import MobileNotifications from './pages/MobileNotifications';
import MobileTemple from './pages/MobileTemple';
import NewsletterEditor from './pages/NewsletterEditor';
import NewsletterView from './pages/NewsletterView';
import Patrons from './pages/Patrons';
import Service from './pages/Service';
import StudentPortal from './pages/StudentPortal';
import MobileInitiation from './pages/MobileInitiation';
import __Layout from './Layout.jsx';


export const PAGES = {
    "About": About,
    "AcolyteApplication": AcolyteApplication,
    "AcolyteDashboard": AcolyteDashboard,
    "Bazaar": Bazaar,
    "Clergy": Clergy,
    "Contact": Contact,
    "Discovrse": Discovrse,
    "EventManager": EventManager,
    "Events": Events,
    "Home": Home,
    "InitiationApplication": InitiationApplication,
    "LiveGrimoire": LiveGrimoire,
    "MagusDashboard": MagusDashboard,
    "MemberDashboard": MemberDashboard,
    "MobileApp": MobileApp,
    "MobileDocuments": MobileDocuments,
    "MobileEvents": MobileEvents,
    "MobileNotifications": MobileNotifications,
    "MobileTemple": MobileTemple,
    "NewsletterEditor": NewsletterEditor,
    "NewsletterView": NewsletterView,
    "Patrons": Patrons,
    "Service": Service,
    "StudentPortal": StudentPortal,
    "MobileInitiation": MobileInitiation,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};