import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, LayoutGrid, TrendingUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Seo } from '../components/Seo';
import { GlassCard, SectionTitle } from '../components/Glass';
import { caseStudies } from '../data';

const caseHighlights = [
  { label: '詢單成長', value: '2.4x' },
  { label: '無效來信', value: '-41%' },
  { label: '續費提升', value: '+29%' },
];

const filterLabels = ['全部', '品牌官網', '預約服務', '會員平台', '電商平台', '企業系統', '整合自動化'];

const categoryStyles: Record<string, { chip: string; dot: string; panel: string; border: string }> = {
  '品牌官網': {
    chip: 'border-fuchsia-300/20 bg-fuchsia-400/10 text-fuchsia-100',
    dot: 'bg-fuchsia-300',
    panel: 'from-fuchsia-400/8 via-white/5 to-cyan-400/8',
    border: 'border-fuchsia-300/18',
  },
  '預約服務': {
    chip: 'border-cyan-300/20 bg-cyan-400/10 text-cyan-100',
    dot: 'bg-cyan-300',
    panel: 'from-cyan-400/8 via-white/5 to-blue-400/8',
    border: 'border-cyan-300/18',
  },
  '會員平台': {
    chip: 'border-violet-300/20 bg-violet-400/10 text-violet-100',
    dot: 'bg-violet-300',
    panel: 'from-violet-400/8 via-white/5 to-fuchsia-400/8',
    border: 'border-violet-300/18',
  },
  '電商平台': {
    chip: 'border-emerald-300/20 bg-emerald-400/10 text-emerald-100',
    dot: 'bg-emerald-300',
    panel: 'from-emerald-400/8 via-white/5 to-cyan-400/8',
    border: 'border-emerald-300/18',
  },
  '企業系統': {
    chip: 'border-gold-300/20 bg-gold-300/10 text-gold-100',
    dot: 'bg-gold-300',
    panel: 'from-gold-300/8 via-white/5 to-cyan-400/8',
    border: 'border-gold-300/18',
  },
  '整合自動化': {
    chip: 'border-sky-300/20 bg-sky-400/10 text-sky-100',
    dot: 'bg-sky-300',
    panel: 'from-sky-400/8 via-white/5 to-violet-400/8',
    border: 'border-sky-300/18',
  },
};

const caseSummary = [
  { label: '平均詢單成長', value: '2.4x', note: '強化首屏與 CTA 後更容易進入詢價' },
  { label: '流程效率提升', value: '37%', note: '把需求、表單與通知串起來' },
  { label: '續費 / 留存', value: '29%', note: '會員與權限模組讓系統更有黏著度' },
];

export function CasesPage() {
  const [openCaseTitle, setOpenCaseTitle] = useState<string | null>(caseStudies[0]?.title ?? null);
  const [activeFilter, setActiveFilter] = useState('全部');

  const filteredCases = useMemo(() => {
    if (activeFilter === '全部') {
      return caseStudies;
    }

    return caseStudies.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const visibleCount = filteredCases.length;

  const filterCounts = useMemo(
    () =>
      filterLabels.map((label) => ({
        label,
        count: label === '全部' ? caseStudies.length : caseStudies.filter((item) => item.category === label).length,
      })),
    [],
  );

  useEffect(() => {
    setOpenCaseTitle(filteredCases[0]?.title ?? null);
  }, [activeFilter, filteredCases]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Seo title="案例 | Velnox" description="卡片式案例展示，可點擊展開詳細內容。" path="/cases" />

      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <SectionTitle
          eyebrow="Cases"
          title="案例展示"
          description="以整齊、清楚、可展開的卡片方式呈現案例，讓信任感與閱讀效率同時成立。"
        />
        <div className="flex items-center gap-3 rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
          <LayoutGrid size={16} className="text-cyan-100" />
          共 {visibleCount} 個案例
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {caseHighlights.map((item) => (
          <GlassCard key={item.label} className="p-5" hover={false}>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-100/55">{item.label}</p>
            <div className="mt-3 flex items-end gap-3">
              <p className="font-display text-3xl font-bold text-white">{item.value}</p>
              <TrendingUp size={18} className="mb-1 text-cyan-100/70" />
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="mt-6 overflow-hidden p-6 sm:p-7">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-cyan-100/55">Results Overview</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">用數字先建立信任</h3>
            <p className="mt-3 text-sm leading-7 text-white/66">
              先看成果，再看細節。這樣案例頁會更像商業簡報，不只是作品展示。
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {caseSummary.map((item) => (
              <div key={item.label} className="rounded-[18px] border border-white/8 bg-white/5 p-4">
                <p className="text-[10px] uppercase tracking-[0.26em] text-white/45">{item.label}</p>
                <p className="mt-3 font-display text-3xl font-bold text-white">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-white/60">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      <GlassCard className="mt-8 overflow-hidden p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-cyan-100/55">Project Filters</p>
            <h3 className="mt-2 text-lg font-semibold text-white">依專案類型切換案例</h3>
          </div>
          <p className="text-sm leading-7 text-white/60">
            這個切換列會讓訪客快速找到相近產業或功能型案例，更像高級作品集的導覽方式。
          </p>
        </div>

        <div className="mt-5 rounded-[22px] border border-white/10 bg-black/18 p-2 shadow-[0_18px_60px_rgba(2,6,23,0.25)]">
          <div className="grid gap-2 md:grid-cols-4 xl:grid-cols-7">
            {filterCounts.map((item) => {
              const active = item.label === activeFilter;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActiveFilter(item.label)}
                  className={`group focus-ring relative overflow-hidden rounded-[18px] px-4 py-3 text-left transition ${
                    active ? 'text-white' : 'text-white/72 hover:text-white'
                  }`}
                >
                  {active ? (
                    <motion.div
                      layoutId="case-filter-active"
                      className="absolute inset-0 rounded-[18px] border border-cyan-300/20 bg-gradient-to-r from-cyan-400/18 via-blue-500/18 to-violet-500/18 shadow-[0_0_32px_rgba(59,130,246,0.16)]"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  ) : (
                    <div className="absolute inset-0 rounded-[18px] bg-white/[0.02] opacity-0 transition group-hover:opacity-100" />
                  )}
                  <div className="relative flex items-center justify-between gap-3">
                    <span className="text-sm font-medium">{item.label}</span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] ${
                        active ? 'bg-white/12 text-white' : 'bg-white/8 text-white/55'
                      }`}
                    >
                      {item.count}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </GlassCard>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredCases.map((item, index) => {
          const isOpen = openCaseTitle === item.title;
          const categoryStyle = categoryStyles[item.category] ?? {
            chip: 'border-white/10 bg-white/5 text-white/72',
            dot: 'bg-white/50',
            panel: 'from-white/5 via-white/5 to-white/5',
            border: 'border-white/10',
          };

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.03 }}
              className="h-full"
            >
              <GlassCard className={`group h-full overflow-hidden p-0 ${categoryStyle.border}`}>
                <button
                  type="button"
                  onClick={() => setOpenCaseTitle(isOpen ? null : item.title)}
                  className="focus-ring flex h-full w-full flex-col items-start justify-between gap-5 p-6 text-left"
                >
                  <div className="flex w-full items-start justify-between gap-4">
                    <div className="min-h-[150px]">
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${categoryStyle.dot}`} />
                        <p className="text-xs uppercase tracking-[0.32em] text-cyan-100/55">{item.client}</p>
                      </div>
                      <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                      <p className={`mt-3 inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.2em] ${categoryStyle.chip}`}>
                        {item.category}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/68">{item.summary}</p>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      <span className="rounded-full border border-cyan-300/18 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold tracking-[0.16em] text-cyan-100">
                        {item.metricValue}
                      </span>
                      <ChevronDown
                        className={`shrink-0 text-cyan-100 transition ${isOpen ? 'rotate-180' : ''}`}
                        size={18}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.stack.slice(0, 3).map((stack) => (
                      <span
                        key={stack}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                      >
                        {stack}
                      </span>
                    ))}
                  </div>

                  <div className={`w-full rounded-[18px] border bg-gradient-to-r p-4 ${categoryStyle.panel} ${categoryStyle.border}`}>
                    <p className="text-xs uppercase tracking-[0.26em] text-cyan-100/55">{item.metricLabel}</p>
                    <p className="mt-2 text-sm leading-7 text-white/70">{item.outcome}</p>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26 }}
                      className="border-t border-white/8 px-6 pb-6"
                    >
                      <div className="grid gap-4 pt-5">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className={`rounded-[18px] border p-4 ${categoryStyle.panel} ${categoryStyle.border}`}>
                            <p className="text-xs uppercase tracking-[0.24em] text-cyan-100/55">成果數字</p>
                            <p className="mt-2 text-2xl font-semibold text-white">{item.metricValue}</p>
                          </div>
                          <div className="rounded-[18px] border border-white/10 bg-white/5 p-4">
                            <p className="text-xs uppercase tracking-[0.24em] text-white/45">結果摘要</p>
                            <p className="mt-2 text-sm leading-7 text-white/68">{item.outcome}</p>
                          </div>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-[18px] border border-white/10 bg-black/20 p-4">
                            <p className="text-xs uppercase tracking-[0.24em] text-white/45">Before</p>
                            <p className="mt-2 text-sm leading-7 text-white/68">{item.before}</p>
                          </div>
                          <div className="rounded-[18px] border border-cyan-300/15 bg-cyan-400/10 p-4">
                            <p className="text-xs uppercase tracking-[0.24em] text-cyan-100/55">After</p>
                            <p className="mt-2 text-sm leading-7 text-white/74">{item.after}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-[0.28em] text-cyan-100/55">Tech Stack</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.stack.map((stack) => (
                              <span
                                key={stack}
                                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/72"
                              >
                                {stack}
                              </span>
                            ))}
                          </div>
                        </div>
                        <ul className="grid gap-3 text-sm leading-7 text-white/68">
                          {item.details.map((detail) => (
                            <li key={detail} className="flex gap-3">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
