/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnnouncementBar } from '@/src/components/AnnouncementBar';
import { CheckoutModal } from '@/src/components/CheckoutModal';
import { Footer } from '@/src/components/Footer';
import { Nav } from '@/src/components/Nav';
import { ScrollScene } from '@/src/components/ScrollScene';
import { About } from '@/src/components/sections/About';
import { Benefits } from '@/src/components/sections/Benefits';
import { BuyNow } from '@/src/components/sections/BuyNow';
import { CompanionApp } from '@/src/components/sections/CompanionApp';
import { Hero } from '@/src/components/sections/Hero';
import { PremiumBanner } from '@/src/components/sections/PremiumBanner';
import { PressStrip } from '@/src/components/sections/PressStrip';
import { Testimonials } from '@/src/components/sections/Testimonials';
import { Unboxing } from '@/src/components/sections/Unboxing';
import { LiquidGlassDefs } from '@/src/components/ui/LiquidGlassCard';
import type { FinishId } from '@/src/lib/finishes';
import type { RoutePath } from '@/src/lib/utils';
import { AboutPage } from '@/src/pages/AboutPage';
import { SubscriptionPage } from '@/src/pages/SubscriptionPage';
import { TechnologyPage } from '@/src/pages/TechnologyPage';

function resolveRoute(pathname: string): RoutePath {
  if (pathname.startsWith('/technology')) return '/technology';
  if (pathname.startsWith('/subscription')) return '/subscription';
  if (pathname.startsWith('/about')) return '/about';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? resolveRoute(window.location.pathname) : '/'
  );
  const [finishId, setFinishId] = useState<FinishId>('silver');
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: RoutePath, hash?: string) => {
    const nextUrl = hash ? `${path}${hash}` : path;
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', nextUrl);
      setRoute(path);
      if (hash) {
        window.setTimeout(() => {
          const target = document.querySelector(hash);
          target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    } else if (hash) {
      const target = document.querySelector(hash);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openCheckout = useCallback(() => {
    setCheckoutOpen(true);
  }, []);

  return (
    <div id="top" className="min-h-screen w-full bg-[#FBF5F1] text-[#0E1014]">
      <LiquidGlassDefs />

      <AnnouncementBar onAction={openCheckout} />

      <Nav
        route={route}
        onNavigate={navigate}
        onOpenCheckout={openCheckout}
      />

      {/* Pinned 3D WebGL ring renders ONLY on Home route */}
      <ScrollScene finishId={finishId} active={route === '/'} />

      <main className="w-full">
        {route === '/' && (
          <>
            <Hero
              finishId={finishId}
              onSelectFinish={setFinishId}
              onOpenCheckout={openCheckout}
              onNavigate={navigate}
            />
            <PressStrip />
            <About onNavigate={navigate} />
            <Benefits />
            <CompanionApp />
            <Unboxing />
            <BuyNow
              finishId={finishId}
              onSelectFinish={setFinishId}
              onOpenCheckout={openCheckout}
            />
            <Testimonials />
            <PremiumBanner
              onOpenCheckout={openCheckout}
              onNavigate={navigate}
            />
          </>
        )}

        {route === '/technology' && (
          <TechnologyPage
            onOpenCheckout={openCheckout}
            onNavigate={navigate}
          />
        )}

        {route === '/subscription' && (
          <SubscriptionPage onOpenCheckout={openCheckout} />
        )}

        {route === '/about' && (
          <AboutPage onOpenCheckout={openCheckout} onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} onOpenCheckout={openCheckout} />

      <CheckoutModal
        open={checkoutOpen}
        finishId={finishId}
        onSelectFinish={setFinishId}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
