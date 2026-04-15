import { useState } from 'react';
import { ChevronDown, LayoutGrid } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Seo } from '../components/Seo';
import { GlassCard, SectionTitle } from '../components/Glass';
import { caseStudies } from '../data';

export function CasesPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
          共 {caseStudies.length} 個案例
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {caseStudies.map((item, index) => {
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
                      <p className="mt-3 text-sm leading-7 text-white/68">{item.summary}</p>
                    </div>
                    <ChevronDown
                      className={`shrink-0 text-cyan-100 transition ${isOpen ? 'rotate-180' : ''}`}
                      size={18}
                    />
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
                    <p className="text-xs uppercase tracking-[0.26em] text-cyan-100/55">Outcome</p>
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
