import { lazy, Suspense, useEffect, useState } from 'react';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Why from './sections/Why';
import PremiumInvite from './sections/PremiumInvite';
import FranchiseInvite from './sections/FranchiseInvite';
import FundedChallenge from './sections/FundedChallenge';
import QuantStory from './sections/QuantStory';
import { mainAction, tradeLive, tradeOpen } from './config';
import Footer from './sections/Footer';
import Legal, { legalDocs } from './sections/Legal';
import FloatingActions from './components/FloatingActions';
import Intro from './sections/Intro';
import { ConsentBanner } from './components/Consent';
import { initAnalytics } from './analytics';

initAnalytics();

// The lower half of the page (calculator, quiz, offices with their maps, the contact form) is fetched in the background
// once the first screen is up, so the first load on a slow phone carries only what it shows.
const loadLower = () => import('./sections/Lower');
const Lower = lazy(loadLower);
const loadFunded = () => import('./sections/Funded');
const Funded = lazy(loadFunded);
const pages = { franchise: lazy(() => import('./sections/Franchise')), premium: lazy(() => import('./sections/Premium')) };

// The header's and the phone bar's main button: whatever this page is for. "Get notified" stays in the funded account section.
const bookCall = { label: 'Book a call', href: '#contact' };
const applyNow = { label: 'Apply now', onClick: () => document.getElementById('apply')?.scrollIntoView() };

const meetUs = { label: 'Meet us', onClick: () => document.getElementById('request')?.scrollIntoView() };
const actions = { franchise: applyNow, premium: meetUs };

const isPage = (name) => !!pages[name] || !!legalDocs[name];

// #/franchise and #/premium show those pages and #/terms, #/privacy and #/risk a legal page; any other hash is a section of the home page.
function usePage() {
  const read = () => window.location.hash.replace(/^#\//, '');
  const [page, setPage] = useState(read);
  useEffect(() => {
    const onChange = () => {
      const next = read();
      setPage(next);
      if (isPage(next)) window.scrollTo({ top: 0, behavior: 'instant' }); // instant: a smooth scroll can be cut short when the long home page swaps for the short legal one
      // Coming back from one of these pages: the section only exists after this render, so scroll to it then.
      else requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView());
    };
    // tapping the link to the page you're already on changes nothing in the address, so no hashchange: go to its top
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#/"]');
      if (a && a.getAttribute('href') === window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onChange);
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('hashchange', onChange); document.removeEventListener('click', onClick); };
  }, []);
  return isPage(page) ? page : null;
}

export default function App() {
  const page = usePage();
  const action = actions[page] ?? bookCall;
  // the glass key greets each new session; a link to a section or a legal page goes straight in
  const Page = pages[page];
  const [entered, setEntered] = useState(() => !!sessionStorage.getItem('exitEntered') || window.location.hash.length > 2);
  const [intro, setIntro] = useState(!entered);
  // fetch the lower half once the opening sequence has played (about 9s), or straight away if the visitor touches,
  // scrolls or taps first, or arrived on a link to a section
  useEffect(() => { if (tradeLive) loadFunded(); }, []);
  useEffect(() => {
    if (window.location.hash.length > 2) { loadLower(); return; }
    const evs = ['pointerdown', 'scroll', 'keydown'];
    const go = () => { clearTimeout(t); evs.forEach((e) => removeEventListener(e, go)); loadLower(); };
    const t = setTimeout(go, 9000);
    evs.forEach((e) => addEventListener(e, go, { once: true, passive: true }));
    return () => { clearTimeout(t); evs.forEach((e) => removeEventListener(e, go)); };
  }, []);
  const enter = () => { sessionStorage.setItem('exitEntered', '1'); setEntered(true); };
  // the page mounts underneath at the press, so the hero's own opening plays as the curtain lifts
  return (
    <>
      {intro && <Intro onEnter={enter} onGone={() => setIntro(false)} />}
      {entered && <>
      <Nav dark={page === 'premium'} action={tradeOpen && action === bookCall ? mainAction : action} />
      {Page ? <Suspense fallback={<div style={{ minHeight: '100vh' }} />}><Page /></Suspense> : page ? <Legal doc={page} /> : (
        <main>
          <Hero />
          {tradeLive && <><FundedChallenge /><Suspense fallback={<div style={{ minHeight: '250vh' }} />}><Funded /></Suspense></>}
          <QuantStory />
          <Services />
          <Why />
          <PremiumInvite />
          <FranchiseInvite />
          {/* holds the space while it loads, so the page doesn't jump */}
          <Suspense fallback={<div style={{ minHeight: '300vh' }} />}><Lower /></Suspense>
        </main>
      )}
      <Footer />
      <FloatingActions action={action} />
      <ConsentBanner />
      </>}
    </>
  );
}
