import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { WorkPage } from './pages/WorkPage';
import { EcosystemPage } from './pages/EcosystemPage';
import { ContactPage } from './pages/ContactPage';
import { ToolkitSalesPage } from './pages/ToolkitSalesPage';
import type { NavigationPath } from './types';

const VALID_PATHS: NavigationPath[] = [
  '/',
  '/about',
  '/our-work',
  '/ecosystem',
  '/contact',
  '/toolkit',
  '/make-your-work-impossible-to-ignore',
];

function resolvePath(rawPath: string): NavigationPath {
  const normalized =
    rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;
  if (VALID_PATHS.includes(normalized as NavigationPath)) {
    return normalized as NavigationPath;
  }
  return '/';
}

export function App() {
  const [currentPath, setCurrentPath] = useState<NavigationPath>(() => {
    if (typeof window !== 'undefined') {
      return resolvePath(window.location.pathname);
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(resolvePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (path: NavigationPath) => {
    setCurrentPath(path);
    window.history.pushState({}, '', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isStandaloneSalesPage =
    currentPath === '/toolkit' || currentPath === '/make-your-work-impossible-to-ignore';

  if (isStandaloneSalesPage) {
    return <ToolkitSalesPage onNavigate={handleNavigate} />;
  }

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage onNavigate={handleNavigate} />;
      case '/about':
        return <AboutPage onNavigate={handleNavigate} />;
      case '/our-work':
        return <WorkPage onNavigate={handleNavigate} />;
      case '/ecosystem':
        return <EcosystemPage onNavigate={handleNavigate} />;
      case '/contact':
        return <ContactPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-neutral-100 flex flex-col font-sans selection:bg-[#d4af37] selection:text-black">
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
