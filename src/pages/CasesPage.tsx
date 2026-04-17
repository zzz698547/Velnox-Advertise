import { useMemo, useState } from 'react';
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

const caseSummary = [
  { label: '平均詢單成長', value: '2.4x', note: '強化首屏與 CTA 後更容易進入詢價' },
  { label: '流程效率提升', value: '37%', note: '把需求、表單與通知串起來' },
  { label: '續費 / 留存', value: '29%', note: '會員與權限模組讓系統更有黏著度' },
];

export function CasesPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeFilter, setActiveFilter] = useState('全部');

  const filteredCases = useMemo(() => {
    if (activeFilter === '全部') {
      return caseStudies;
    }

    return caseStudies.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const visibleCount = filteredCases.length;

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

      <div className="mt-8 flex flex-wrap gap-2">
        {filterLabels.map((label) => {
          const active = label === activeFilter;
          return (
            <button
              key={label}
              type="button"
              onClick={() => {
                setActiveFilter(label);
                setOpenIndex(0);
              }}
              className={`focus-ring rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? 'border border-cyan-300/18 bg-cyan-400/12 text-cyan-100'
                  : 'border border-white/10 bg-white/5 text-white/68 hover:border-cyan-300/25 hover:bg-white/8 hover:text-white'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredCases.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.03 }}
              className="h-full"
            >
              <GlassCard className="group h-full overflow-hidden p-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="focus-ring flex h-full w-full flex-col items-start justify-between gap-5 p-6 text-left"
                >
                    <div className="flex w-full items-start justify-between gap-4">
                      <div className="min-h-[150px]">
                        <p className="text-xs uppercase tracking-[0.32em] text-cyan-100/55">{item.client}</p>
                        <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                        <p className="mt-3 inline-flex rounded-full border border-cyan-300/18 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-cyan-100">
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

                  <div className="w-full rounded-[18px] border border-white/8 bg-black/20 p-4">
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
                          <div className="rounded-[18px] border border-cyan-300/15 bg-cyan-400/10 p-4">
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
