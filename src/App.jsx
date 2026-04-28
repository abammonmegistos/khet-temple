import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import DarkModeProvider from '@/lib/DarkModeProvider';
import { AnimatePresence } from 'framer-motion';
import MobilePageTransition from '@/components/mobile/MobilePageTransition';

// Mobile app pages
import MobileApp from './pages/MobileApp';
import MobileDashboard from './pages/MobileDashboard';
import MobileServices from './pages/MobileServices';
import MobileLibrary from './pages/MobileLibrary';
import MobileInitiation from './pages/MobileInitiation';
import MobileNewsletter from './pages/MobileNewsletter';
import MobileAccount from './pages/MobileAccount';
import MobileDonate from './pages/MobileDonate';
import MobileNewsletterView from './pages/MobileNewsletterView';
import MobileCommunity from './pages/MobileCommunity';
import MobilePrivacyPolicy from './pages/MobilePrivacyPolicy';
import MobileSupport from './pages/MobileSupport';
import MobileAcolyteApplication from './pages/MobileAcolyteApplication';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      {Object.entries(Pages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      {/* Mobile App Routes */}
      <Route path="/MobileApp" element={<MobilePageTransition><MobileApp /></MobilePageTransition>} />
      <Route path="/MobileDashboard" element={<MobilePageTransition><MobileDashboard /></MobilePageTransition>} />
      <Route path="/MobileServices" element={<MobilePageTransition><MobileServices /></MobilePageTransition>} />
      <Route path="/MobileLibrary" element={<MobilePageTransition><MobileLibrary /></MobilePageTransition>} />
      <Route path="/MobileInitiation" element={<MobilePageTransition><MobileInitiation /></MobilePageTransition>} />
      <Route path="/MobileNewsletter" element={<MobilePageTransition><MobileNewsletter /></MobilePageTransition>} />
      <Route path="/MobileAccount" element={<MobilePageTransition><MobileAccount /></MobilePageTransition>} />
      <Route path="/MobileDonate" element={<MobilePageTransition><MobileDonate /></MobilePageTransition>} />
      <Route path="/MobileNewsletterView" element={<MobilePageTransition><MobileNewsletterView /></MobilePageTransition>} />
      <Route path="/MobileCommunity" element={<MobilePageTransition><MobileCommunity /></MobilePageTransition>} />
      <Route path="/MobilePrivacyPolicy" element={<MobilePageTransition><MobilePrivacyPolicy /></MobilePageTransition>} />
      <Route path="/MobileSupport" element={<MobilePageTransition><MobileSupport /></MobilePageTransition>} />
      <Route path="/MobileAcolyteApplication" element={<MobilePageTransition><MobileAcolyteApplication /></MobilePageTransition>} />

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <DarkModeProvider>
      <AuthProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <NavigationTracker />
            <AuthenticatedApp />
          </Router>
          <Toaster />
        </QueryClientProvider>
      </AuthProvider>
    </DarkModeProvider>
  )
}

export default App