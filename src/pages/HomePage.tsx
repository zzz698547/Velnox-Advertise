import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers3,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/Button';
import { GlassCard, SectionTitle } from '../components/Glass';
import { Seo } from '../components/Seo';
import { LINE_URL, caseStudies, featureCards, serviceGroups, timeline } from '../data';

const highlightStats = [
  { value: '24+', label: '核心服務模組' },
  { value: '3x', label: '提高詢價機會' },
  { value: 'A+', label: '高端品牌感' },
];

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
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-28 lg:pt-16">
          <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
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
                className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg"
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
                立即諮詢
              </ButtonLink>
              <Link
                to="/services"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-[14px] border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/30 hover:bg-white/8 hover:text-cyan-100"
              >
                查看服務
                <ArrowRight size={16} />
              </Link>
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-[14px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_20px_50px_rgba(59,130,246,0.28)] transition hover:scale-[1.02] hover:brightness-110"
                >
                  LINE 立即聯絡
                  <ArrowRight size={16} />
                </a>
              </motion.div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {highlightStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.26 + index * 0.05 }}
                  >
                    <GlassCard className="p-5" hover={false}>
                      <p className="font-display text-3xl font-bold text-white">{stat.value}</p>
                      <p className="mt-2 text-sm leading-6 text-white/60">{stat.label}</p>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 top-10 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl" />
              <div className="absolute -right-2 top-4 h-60 w-60 rounded-full bg-violet-500/20 blur-3xl" />
              <GlassCard className="relative overflow-hidden p-5 sm:p-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.25),transparent_36%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.22),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />
                <div className="relative grid gap-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.32em] text-cyan-100/55">System Preview</p>
                      <h2 className="mt-2 text-2xl font-semibold text-white">Enterprise Dashboard</h2>
                    </div>
                    <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
                      Live
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-[1fr_0.88fr]">
                    <div className="rounded-[20px] border border-white/10 bg-white/5 p-5">
                      <div className="flex items-center gap-3">
                        <img src={logoUrl} alt="Velnox Logo" className="h-9 w-auto" />
                        <div className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-100">
                          98.2% Health
                        </div>
                      </div>
                      <div className="mt-6 grid gap-3">
                        {[
                          { label: '詢問轉換', value: '+42%' },
                          { label: '流程自動化', value: '+71%' },
                          { label: '營運效率', value: '+58%' },
                        ].map((row) => (
                          <div key={row.label} className="flex items-center justify-between rounded-[16px] border border-white/8 bg-black/20 px-4 py-3">
                            <span className="text-sm text-white/68">{row.label}</span>
                            <span className="font-display text-lg font-semibold text-cyan-100">{row.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4">
                      <div className="rounded-[20px] border border-white/10 bg-black/20 p-5">
                        <p className="text-sm uppercase tracking-[0.28em] text-white/45">Trust Layer</p>
                        <p className="mt-3 text-base leading-8 text-white/68">
                          透明價格、清楚流程、強 CTA 與高級視覺，讓訪客快速建立信任。
                        </p>
                      </div>
                      <div className="rounded-[20px] border border-cyan-300/20 bg-gradient-to-br from-cyan-400/10 via-white/5 to-violet-500/10 p-5 shadow-[0_0_40px_rgba(59,130,246,0.12)]">
                        <p className="text-sm uppercase tracking-[0.28em] text-cyan-100/60">CTA</p>
                        <p className="mt-3 text-lg font-semibold text-white">讓每一次點擊都朝詢價前進。</p>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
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
        <SectionTitle
          eyebrow="Process"
          title="清楚的 7 步驟流程，讓客戶更安心"
          description="把合作節奏與交付方式透明化，是提高信任感與成交率的關鍵。"
        />
        <div className="mt-10 grid gap-4">
          {timeline.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.04 }}
            >
              <GlassCard className="p-6">
                <div className="grid gap-4 md:grid-cols-[100px_1fr_120px] md:items-center">
                  <div className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-100/60">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/65">{step.description}</p>
                  </div>
                  <p className="text-left text-sm text-white/55 md:text-right">{step.duration}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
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
              <p className="text-xs uppercase tracking-[0.28em] text-cyan-100/55">{item.client}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-base leading-8 text-white/68">{item.summary}</p>
              <p className="mt-5 text-base font-medium text-cyan-100">{item.outcome}</p>
            </GlassCard>
          ))}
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
    </>
  );
}
