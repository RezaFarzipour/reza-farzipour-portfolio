import { Link, useLocation, useHydrated } from '@tanstack/react-router';
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, Download, Github, Linkedin, Menu, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { profile } from '@/data/projects';

export function PendingLink({ children, kind, className = '' }: { children: ReactNode; kind: string; className?: string }) {
  return <Dialog><DialogTrigger className={className}>{children}</DialogTrigger><DialogContent><DialogTitle>{kind} coming soon</DialogTitle><DialogDescription>This portfolio is awaiting Reza’s {kind.toLowerCase()}. No placeholder destination is used.</DialogDescription></DialogContent></Dialog>;
}
export function ResumeButton({ subtle = false }: { subtle?: boolean }) {
  const className = `button ${subtle ? 'button-secondary' : 'button-primary'}`;
  return profile.resume ? <a href={profile.resume} download className={className}>Download Resume <Download size={15} /></a> : <PendingLink kind="Resume" className={className}>Download Resume <Download size={15} /></PendingLink>;
}
export function SocialLinks({ labels = true }: { labels?: boolean }) {
  return <div className="social-links">{([{ name: 'GitHub', icon: Github, url: profile.github }, { name: 'LinkedIn', icon: Linkedin, url: profile.linkedin }]).map(({ name, icon: Icon, url }) => url ? <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}><Icon size={17} />{labels && name}<ArrowUpRight size={13} /></a> : <PendingLink key={name} kind={`${name} profile`} className="social-link"><Icon size={17} /><span>{labels ? name : <span className="sr-only">{name}</span>}</span>{labels && <ArrowUpRight size={13} />}</PendingLink>)}</div>;
}
const sections = ['About', 'Experience', 'Projects', 'Skills', 'Contact'];
export function Header() {
  const pathname = useLocation({ select: location => location.pathname });
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  useEffect(() => {
    if (pathname !== '/') { setActive('Projects'); return; }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -65% 0px' });
    sections.forEach(section => { const element = document.getElementById(section.toLowerCase()); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, [pathname]);
  return <header className="site-header"><div className="header-inner"><Link to="/" className="wordmark" aria-label="Reza Farzipour home"><span className="monogram">rf<span>.</span></span><span>Reza Farzipour<span className="wordmark-period">.</span></span></Link><nav className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation">{sections.map(section => <Link key={section} to="/" hash={section.toLowerCase()} onClick={() => { setOpen(false); setActive(section.toLowerCase()); }} aria-current={active === section.toLowerCase() ? 'location' : undefined} className={active === section.toLowerCase() ? 'nav-active' : ''}>{section}</Link>)}</nav><div className="header-actions"><ResumeButton subtle />{hydrated && <button className="menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>}</div></div></header>;
}
export function SectionHeading({ number, label, title, children }: { number: string; label: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><div><div className="eyebrow"><span>{number}</span> / {label}</div><h2>{title}</h2></div>{children && <div className="section-intro">{children}</div>}</div>;
}
export function Contact() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const hydrated = useHydrated();
  async function copy() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setError(''); }
    catch { setError('Copy unavailable. Please select and copy the email address.'); }
  }
  return <section id="contact" className="contact-section section"><div className="contact-top"><div className="eyebrow"><span>05</span> / Get in touch</div><span className="availability"><span /> Open to Remote Opportunities</span></div><h2>Let’s build something<br /><span>meaningful.</span><ArrowUpRight className="contact-arrow" /></h2><div className="contact-bottom"><div><p>Have a challenging problem or an opportunity in mind?<br />I’m open to remote frontend roles and thoughtful collaborations.</p><div className="email-row">{profile.email ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : <span className="email-placeholder">Email address to be added</span>}{hydrated && <button className="copy-button" onClick={copy} disabled={!profile.email} aria-label="Copy email">{copied ? <Check size={17} /> : <Copy size={17} />}</button>}</div><span role="status" className="copy-status">{copied ? 'Email copied to clipboard' : error || (!profile.email ? 'Contact details coming soon' : '')}</span></div><div className="contact-links"><ResumeButton subtle /><SocialLinks /></div></div></section>;
}
export function Footer() {
  return <footer className="site-footer container"><div><Link to="/" className="footer-name">Reza Farzipour<span>.</span></Link><p>Thoughtful interfaces. Solid engineering.</p></div><div className="footer-right"><span>© 2026 Reza Farzipour</span><SocialLinks labels={false} /><button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><ArrowUp size={17} /></button></div></footer>;
}
export function PortraitPlaceholder() {
  return <div className="engineer-card" aria-label="Professional portrait placeholder"><div className="portrait-corner"><span className="tiny-square" /> ENGINEER, AT HEART</div><div className="portrait-lines" aria-hidden="true"><span /><span /><span /></div><div className="portrait-monogram" aria-hidden="true">rf<span>.</span></div><div className="portrait-code"><span>01</span> const engineer = &#123;<br /><span>02</span> &nbsp; focus: <em>“the details”</em>,<br /><span>03</span> &nbsp; mindset: <em>“build better”</em><br /><span>04</span> &#125;;</div><div className="portrait-bottom"><span>REZA FARZIPOUR</span><span>Portrait to be added <ArrowUpRight size={12} /></span></div></div>;
}
export function ScrollCue() { return <a className="scroll-cue" href="#projects"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>; }
