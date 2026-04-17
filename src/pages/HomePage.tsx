import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Layers3,
  MessageSquareMore,
  Quote,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/Button';
import { GlassCard, SectionTitle } from '../components/Glass';
import { ProcessShowcase } from '../components/ProcessShowcase';
import { Seo } from '../components/Seo';
import { LINE_URL, caseStudies, featureCards, serviceGroups, timeline } from '../data';

const heroFacts = ['24+ 核心模組', '7 步驟交付', '可直接部署到 Render'];

const advantages = [
  {
    title: '完整客製開發',
    description: '從品牌網站到企業系統，依需求規劃，不套模板，直接做出符合商業目標的架構。',
    icon: Sparkles,
  },
  {
    title: '高質感 UI/UX',
    description: '深色科技風、玻璃質感、柔光層次與細節動畫，讓品牌看起來更可信、更高級。',
    icon: Layers3,
  },
  {
    title: '可擴充系統架構',
    description: '預留會員、後台、API、通知與報表等模組，讓網站能跟著業務一起成長。',
    icon: Cpu,
  },
  {
    title: '商業流程整合',
    description: '把詢價、通知、權限、訂單與內部作業串在同一個流程，提升效率與轉換率。',
    icon: Workflow,
  },
];

const trustSignals = [
  {
    title: '透明報價',
    description: '先確認功能與規模，再進入正式估算，降低來回猜測。',
    icon: ShieldCheck,
  },
  {
    title: '7 步驟交付',
    description: '從訪談、規劃到驗收，每一段都有確認點與進度感。',
    icon: Workflow,
  },
  {
    title: '可擴充架構',
    description: '先做好網站骨架，之後要接會員、後台或 API 都能延伸。',
    icon: Cpu,
  },
  {
    title: '即時聯絡',
    description: 'LINE、電話、Gmail 都已預留，讓詢價動線更直接。',
    icon: MessageSquareMore,
  },
];

const industryPills = ['製造業', '教育科技', '顧問服務', '零售電商', '品牌官網', '企業系統'];

const feedbackCards = [
  {
    label: '合作回饋摘要 · 顧問型專案',
    title: '流程透明，內部很好決策',
    description: '每一階段都能看到進度與確認點，讓客戶在決策過程中更安心。',
  },
  {
    label: '合作回饋摘要 · 品牌站專案',
    title: '文案與視覺更像成熟品牌',
    description: '頁面不再只是展示功能，而是把品牌定位、案例與 CTA 串成成交路徑。',
  },
  {
    label: '合作回饋摘要 · 系統整合專案',
    title: '交付後也方便持續擴充',
    description: '預留會員、後台與 API 結構，後續新增模組不需要整站重做。',
  },
];

export function HomePage() {
  const logoUrl = '/velnox-logo-transparent.png';

  return (
    <>
      <Seo
        title="Velnox | Custom Systems. Limitless Possibilities."
        description="Velnox 專注於客製化系統開發、自動化流程、企業平台建置與商業數位化，幫助品牌提升效率、整合流程、擴大營運。"
        path="/"
      />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(59,130,246,0.18),transparent_22%),radial-gradient(circle_at_80%_15%,rgba(168,85,247,0.18),transparent_24%),radial-gradient(circle_at_60%_70%,rgba(96,165,250,0.12),transparent_24%)]" />
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          <GlassCard className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_36%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.12),transparent_28%)]" />
            <div className="relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
              <div className="relative z-10">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.34em] text-cyan-100/75"
              >
                <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.8)]" />
                Velnox · Custom Systems. Limitless Possibilities.
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="mt-6 max-w-4xl font-display text-6xl font-bold leading-[0.95] tracking-[-0.05em] text-white sm:text-7xl lg:text-[6.7rem]"
              >
                <span className="relative inline-block">
                  <span className="relative z-10 block bg-gradient-to-r from-white via-cyan-100 to-violet-200 bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(103,232,249,0.28)]">
                    維爾諾斯
                  </span>
                  <span
                    aria-hidden="true"
                    className="hero-neon-sweep pointer-events-none absolute inset-0 -skew-x-12 bg-[linear-gradient(120deg,transparent_35%,rgba(255,255,255,0.82)_50%,transparent_65%)] bg-[length:220%_100%] opacity-65 mix-blend-screen"
                  />
                </span>
                <span className="mt-4 block max-w-3xl bg-gradient-to-r from-cyan-200 via-blue-200 to-violet-300 bg-clip-text text-[0.34em] font-semibold tracking-[0.42em] text-transparent drop-shadow-[0_0_26px_rgba(129,140,248,0.24)]">
                  系統開發
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14 }}
                className="mt-6 max-w-lg text-base leading-8 text-white/70 sm:text-lg"
              >
                Velnox 專注於客製化系統開發、自動化流程、企業平台建置與商業數位化，幫助品牌提升效率、整合流程、擴大營運。
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-10 flex flex-col gap-3 sm:flex-row"
              >
                <ButtonLink to="/contact" className="justify-center">
                  查看價格
                </ButtonLink>
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-[14px] border border-cyan-300/18 bg-white/6 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/30 hover:bg-white/10 hover:text-cyan-100"
                >
                  立即諮詢
                  <ArrowRight size={16} />
                </a>
                <Link
                  to="/services"
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-[14px] border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/30 hover:bg-white/8 hover:text-cyan-100"
                >
                  查看服務
                  <ArrowRight size={16} />
                </Link>
              </motion.div>

              <div className="mt-9 flex flex-wrap gap-2">
                {heroFacts.map((fact, index) => (
                  <motion.span
                    key={fact}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.26 + index * 0.04 }}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium tracking-[0.18em] text-white/68"
                  >
                    {fact}
                  </motion.span>
                ))}
              </div>
              </div>

              <div className="relative">
                <div className="absolute -left-12 top-10 h-52 w-52 rounded-full bg-cyan-400/18 blur-3xl" />
                <div className="absolute -right-6 top-6 h-72 w-72 rounded-full bg-violet-500/18 blur-3xl" />
                <div className="relative grid gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.32em] text-cyan-100/55">System Preview</p>
                      <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Velnox Control Surface</h2>
                    </div>
                    <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
                      Live
                    </span>
                  </div>

                  <div className="rounded-[24px] border border-white/10 bg-[#09101f]/80 p-5 shadow-[0_24px_80px_rgba(2,6,23,0.45)]">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <img src={logoUrl} alt="Velnox Logo" className="h-10 w-auto" />
                        <div className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-100">
                          98.2% Health
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-[1.15fr_0.85fr]">
                        <div className="rounded-[18px] border border-white/8 bg-white/5 p-4">
                          <p className="text-xs uppercase tracking-[0.28em] text-white/45">核心指標</p>
                          <div className="mt-4 grid gap-3">
                            {[
                              { label: '詢問轉換', value: '+42%', width: '82%' },
                              { label: '流程自動化', value: '+71%', width: '94%' },
                              { label: '營運效率', value: '+58%', width: '88%' },
                            ].map((row) => (
                              <div key={row.label} className="grid gap-2">
                                <div className="flex items-center justify-between text-sm text-white/70">
                                  <span>{row.label}</span>
                                  <span className="font-medium text-cyan-100">{row.value}</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-white/8">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
                                    style={{ width: row.width }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid gap-3">
                          <div className="rounded-[18px] border border-white/8 bg-white/5 p-4">
                            <p className="text-xs uppercase tracking-[0.28em] text-white/45">當前狀態</p>
                            <p className="mt-3 text-base leading-7 text-white/68">
                              需求、預算與交付節點已經被整理成可執行的專案路線。
                            </p>
                          </div>
                          <div className="rounded-[18px] border border-cyan-300/18 bg-cyan-400/10 p-4">
                            <p className="text-xs uppercase tracking-[0.28em] text-cyan-100/60">Conversion Focus</p>
                            <p className="mt-3 text-lg font-semibold text-white">讓每一次點擊都朝詢價前進。</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { label: '成交漏斗', value: '清楚' },
                      { label: '擴充空間', value: '充足' },
                      { label: '交付感', value: '穩定' },
                    ].map((item) => (
                      <div key={item.label} className="rounded-[18px] border border-white/8 bg-white/5 px-4 py-3">
                        <p className="text-[10px] uppercase tracking-[0.26em] text-white/45">{item.label}</p>
                        <p className="mt-2 text-base font-semibold text-white">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Services"
          title="24 個高價值服務模組"
          description="每個服務卡片都以高級 SaaS 的方式呈現，並依照用途分組，讓訪客更快找到自己需要的解決方案。"
        />
        <div className="mt-10 grid gap-10">
          {serviceGroups.map((group) => (
            <div key={group.title} className="grid gap-5">
              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold uppercase tracking-[0.34em] text-cyan-100/60">{group.title}</p>
                <p className="max-w-2xl text-base leading-8 text-white/60">{group.description}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {group.items.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ delay: index * 0.02 }}
                    >
                      <GlassCard className="group h-full p-6">
                        <div className="flex h-full flex-col gap-4">
                          <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] border border-cyan-300/15 bg-gradient-to-br from-cyan-400/10 via-blue-500/10 to-violet-500/10 text-cyan-100 transition group-hover:border-cyan-300/35 group-hover:shadow-[0_0_28px_rgba(59,130,246,0.18)]">
                              <Icon size={22} />
                            </div>
                            <h3 className="text-lg font-semibold leading-tight text-white sm:text-xl">{item.title}</h3>
                          </div>
                          <p className="text-base leading-8 text-white/62">{item.description}</p>
                          <div className="mt-auto flex items-center gap-2 pt-2 text-xs uppercase tracking-[0.24em] text-cyan-100/45">
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                            Custom Build
                          </div>
                        </div>
                      </GlassCard>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-2">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard className="p-6">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] border border-cyan-300/15 bg-cyan-400/10 text-cyan-100">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-base leading-8 text-white/66">{item.description}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <ProcessShowcase
          title="清楚的 7 步驟流程，讓客戶更安心"
          description="把合作節奏與交付方式透明化，是提高信任感與成交率的關鍵。"
          steps={timeline}
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionTitle
              eyebrow="Selected Work"
              title="案例展示"
              description="用案例強化信任感，讓高意圖訪客更快願意聯絡。"
            />
          </div>
          <div className="flex items-center lg:justify-end">
            <ButtonLink to="/cases">查看案例</ButtonLink>
          </div>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {caseStudies.map((item) => (
            <GlassCard key={item.title} className="p-6">
              <div className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-cyan-100/55">{item.client}</p>
                    <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                  </div>
                  <span className="rounded-full border border-cyan-300/18 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold tracking-[0.16em] text-cyan-100">
                    {item.metricValue}
                  </span>
                </div>
                <p className="mt-3 text-base leading-8 text-white/68">{item.summary}</p>
                <div className="mt-5 rounded-[18px] border border-white/8 bg-black/18 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/45">{item.metricLabel}</p>
                  <p className="mt-2 text-sm leading-7 text-white/72">{item.outcome}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <GlassCard className="p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.38em] text-cyan-100/55">Trust</p>
            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
              合作回饋與信任素材
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">
              不是把功能塞滿，而是先讓訪客知道風險怎麼控、流程怎麼走、交付怎麼驗收，這才是會成交的網站。
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {trustSignals.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-[18px] border border-white/8 bg-white/5 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-[14px] border border-cyan-300/15 bg-cyan-400/10 text-cyan-100">
                        <Icon size={18} />
                      </div>
                      <p className="text-base font-semibold text-white">{item.title}</p>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-white/62">{item.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {industryPills.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium tracking-[0.18em] text-white/72"
                >
                  {item}
                </span>
              ))}
            </div>
          </GlassCard>

          <div className="grid gap-4 md:grid-cols-3">
            {feedbackCards.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.06 }}
              >
                <GlassCard className="h-full p-6">
                  <div className="flex h-full flex-col">
                    <Quote className="text-cyan-100/55" size={18} />
                    <p className="mt-4 text-xs uppercase tracking-[0.26em] text-cyan-100/55">{item.label}</p>
                    <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-4 text-base leading-8 text-white/65">{item.description}</p>
                    <div className="mt-auto pt-6">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs tracking-[0.18em] text-white/60">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                        回饋摘要
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <GlassCard className="overflow-hidden p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.38em] text-cyan-100/55">Brand Promise</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
                Velnox 讓複雜系統變得更清楚、更高級，也更好成交
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {featureCards.slice(0, 4).map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-[20px] border border-white/8 bg-white/5 p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-cyan-300/15 bg-cyan-400/10 text-cyan-100">
                        <Icon size={18} />
                      </div>
                      <p className="text-lg font-semibold text-white">{item.title}</p>
                    </div>
                    <p className="mt-4 text-base leading-8 text-white/62">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </GlassCard>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <GlassCard className="overflow-hidden p-8 sm:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.38em] text-cyan-100/55">Call to Action</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
                準備好打造你的專屬系統了嗎？
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">
                立即與 Velnox 聯絡，取得免費需求評估與系統規劃建議。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-[14px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_20px_50px_rgba(59,130,246,0.26)] transition hover:scale-[1.02] hover:brightness-110"
              >
                LINE 立即洽詢
                <ArrowRight size={16} />
              </a>
              <ButtonLink to="/contact">填寫需求表單</ButtonLink>
            </div>
          </div>
        </GlassCard>
      </section>
    </>
  );
}
