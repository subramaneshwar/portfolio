import Nav from '@/components/Nav';
import SideRails from '@/components/SideRails';
import HeroSection from '@/components/HeroSection';
import Ticker from '@/components/Ticker';
import AboutSection from '@/components/AboutSection';
import WorkSection from '@/components/WorkSection';
import StackSection from '@/components/StackSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';
import CursorCanvas from '@/components/CursorCanvas';
import ChatPanel from '@/components/ChatPanel';
import TweaksPanel from '@/components/TweaksPanel';
import ScrollReveal from '@/components/ScrollReveal';
import { RESUME_DATA } from '@/lib/resume';

export default function Page() {
  return (
    <>
      <Loader />
      <CursorCanvas />
      <Nav />
      <SideRails />
      <HeroSection />
      <Ticker />
      <AboutSection />
      <WorkSection products={RESUME_DATA.products} />
      <StackSection />
      <ContactSection />
      <Footer />
      <ChatPanel />
      <TweaksPanel />
      <ScrollReveal />
    </>
  );
}
