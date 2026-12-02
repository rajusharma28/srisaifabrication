import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Route, Switch, useLocation } from 'wouter';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location]);
  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-white text-[#222222] selection:bg-[#eaf3ff] selection:text-[#082b65]">
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/about" component={AboutPage} />
            <Route path="/services" component={ServicesPage} />
            <Route path="/blog" component={BlogPage} />
            <Route path="/blog/:slug">
              {(params) => <BlogPostPage slug={params.slug} />}
            </Route>
            <Route path="/contact" component={ContactPage} />
            <Route>{() => <HomePage />}</Route>
          </Switch>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}

export default App;
