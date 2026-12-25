import { avisoRecessoAtivo } from '@/config/aviso-recesso';
import { useHojeEmMaceio } from '@/lib/maceio';
import { useEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import HashScroll from './HashScroll';
import Popup from '@/components/ui/popup';
import AvisoRecesso from './AvisoRecesso';
import BannerGate from '@/features/notificacoes/BannerGate';

export default function Layout() {
  const { pathname } = useLocation();
  const hoje = useHojeEmMaceio();
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      document.getElementById('conteudo')?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname]);
  return (
    <div className="site-background min-h-screen text-[#1E293B]">
      <ScrollRestoration />
      <HashScroll />
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-hidden">
        <Outlet />
      </main>
      <Footer />
      {avisoRecessoAtivo(hoje) && <div aria-hidden className="h-16 sm:h-12" />}
      <Popup />
      <BannerGate />
      <AvisoRecesso />
    </div>
  );
}
