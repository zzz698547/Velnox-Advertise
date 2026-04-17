import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Mail, Menu, MessageSquareMore, Phone, X } from 'lucide-react';
import { contactChannels, LINE_URL, navItems, EMAIL_ADDRESS, PHONE_NUMBER } from '../data';
import { ButtonLink } from './Button';

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [contactOpen, setContactOpen] = useState(true);
  const logoUrl = '/velnox-logo-transparent.png';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(max-width: 639px)').matches) {
      setContactOpen(false);
    }
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="noise-overlay" />
      <div className="gold-glow left-[-4rem] top-24 h-72 w-72 animate-pulseGlow" />
      <div className="gold-glow right-0 top-[28rem] h-[26rem] w-[26rem] animate-floaty" />

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled ? 'border-white/10 bg-ink-950/82 shadow-[0_20px_60px_rgba(2,6,23,0.55)] backdrop-blur-2xl' : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoUrl} alt="Velnox Logo" className="h-11 w-auto drop-shadow-[0_0_24px_rgba(114,97,255,0.18)]" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm transition ${
                    isActive
                      ? 'bg-cyan-400/12 text-cyan-100 shadow-[0_0_0_1px_rgba(34,211,238,0.16)]'
                      : item.label === '價格'
                        ? 'text-gold-100/90 hover:bg-white/5 hover:text-gold-100'
                        : 'text-white/72 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={LINE_URL}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2.5 whitespace-nowrap rounded-[14px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-2.5 text-[13px] font-semibold leading-none tracking-[0.08em] text-white shadow-[0_18px_40px_rgba(59,130,246,0.25)] transition hover:scale-[1.02] hover:brightness-110"
            >
              LINE 諮詢
            </a>
          </div>

          <button
            type="button"
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
            aria-label="開啟導覽選單"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {open ? (
          <div className="border-t border-white/8 bg-ink-950/95 px-4 py-4 lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:px-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm transition ${
                      isActive ? 'bg-white/8 text-gold-100' : 'text-white/72 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-2">
                <ButtonLink to="/contact" className="w-full justify-center">
                  立即詢價
                </ButtonLink>
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring mt-3 inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-[14px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-4 py-3 text-[13px] font-semibold leading-none tracking-[0.08em] text-white transition hover:brightness-110"
                >
                  LINE 諮詢
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/8 bg-black/30">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="font-display text-2xl font-bold text-white">Velnox</p>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/65">
                Velnox 的心路歷程，源自我們對「好系統應該真正服務品牌」的執著。
                從初期的客製化網站，到後來的自動化流程與企業平台建置，我們一路把想法落地，
                把複雜的營運變得更簡單、更穩定，也讓每個品牌都能用更高效率走向長期成長。
              </p>

              <div className="mt-6 grid max-w-xl gap-3 sm:grid-cols-3">
                {[
                  { label: '透明報價', value: '先釐清再報價' },
                  { label: '7 步驟流程', value: '合作更安心' },
                  { label: '可擴充架構', value: '之後能持續長大' },
                ].map((item) => (
                  <div key={item.label} className="rounded-[18px] border border-white/8 bg-white/5 p-4">
                    <p className="text-[10px] uppercase tracking-[0.26em] text-white/45">{item.label}</p>
                    <p className="mt-2 text-sm font-medium leading-6 text-white/78">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-200/70">Contact</p>
              <div className="mt-4 grid gap-3">
                {contactChannels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="group flex items-center gap-3 rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/78 transition hover:border-white/20 hover:bg-white/8 hover:text-white"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-[14px] border border-cyan-300/15 bg-cyan-400/10 text-cyan-100 transition group-hover:bg-cyan-400/15 group-hover:text-white">
                        <Icon size={18} />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="font-medium">{channel.label}</span>
                        <span className="truncate text-xs text-white/48">
                          {channel.label === 'LINE' ? '立即私訊' : channel.label === '電話' ? PHONE_NUMBER : EMAIL_ADDRESS}
                        </span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-white/8 pt-5 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs tracking-[0.22em] text-white/70">
                SSL 認證
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs tracking-[0.22em] text-white/70">
                安全加密連線
              </span>
            </div>
            <p>© 2026 Velnox. 版權所有。</p>
          </div>
        </div>
      </footer>

      <div className="fixed right-1 top-1/2 z-40 -translate-y-1/2 max-sm:right-3 max-sm:top-auto max-sm:bottom-4 max-sm:translate-y-0 sm:right-2">
        <div className="flex items-stretch gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setContactOpen((value) => !value)}
            className="flex h-8 w-8 items-center justify-center rounded-[14px] border border-cyan-300/20 bg-slate-950/90 text-white shadow-[0_14px_34px_rgba(15,23,42,0.55)] backdrop-blur-2xl transition hover:scale-[1.03] hover:border-cyan-300/35 sm:h-11 sm:w-11 sm:rounded-[16px]"
            aria-label={contactOpen ? '收合聯絡選單' : '展開聯絡選單'}
          >
            <span className="text-base leading-none sm:text-xl">{contactOpen ? '−' : '+'}</span>
          </button>

          {contactOpen ? (
            <div className="flex flex-col items-center">
              <div className="flex w-[44px] flex-col items-center rounded-[18px] border border-cyan-300/20 bg-[#0d74da] px-1 py-1 shadow-[0_20px_60px_rgba(15,23,42,0.45)] sm:w-[60px] sm:rounded-[20px] sm:px-1.5 sm:py-1.5">
                {contactChannels.map((channel, index) => {
                  const Icon = channel.icon;
                  const isLast = index === contactChannels.length - 1;
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                      className={`flex h-8 w-full items-center justify-center rounded-[13px] text-white transition hover:scale-[1.03] sm:h-10 sm:rounded-[14px] ${
                        isLast ? '' : 'border-b border-white/25'
                      }`}
                      aria-label={channel.label}
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0d74da] shadow-[0_8px_20px_rgba(15,23,42,0.22)] sm:h-8 sm:w-8">
                        <Icon size={12} className="sm:hidden" />
                        <Icon size={16} className="hidden sm:block" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
