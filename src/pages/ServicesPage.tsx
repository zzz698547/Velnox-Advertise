import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { GlassCard, SectionTitle } from '../components/Glass';
import { LINE_URL, serviceGroups } from '../data';

export function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Seo title="服務 | Velnox" description="Velnox 24 項高端客製化系統服務。" path="/services" />

      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <SectionTitle
          eyebrow="Services"
          title="24 項系統服務總覽"
          description="每個服務模組都以商業價值為核心，適合品牌官網、企業平台、流程自動化與管理系統建置。"
        />
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <a
          href={LINE_URL}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-[14px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_20px_50px_rgba(59,130,246,0.22)] transition hover:scale-[1.02] hover:brightness-110"
          >
            LINE 立即洽詢
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <div className="mt-10 grid gap-10">
        {serviceGroups.map((group) => (
          <section key={group.title} className="grid gap-5">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-cyan-100/60">{group.title}</p>
              <p className="max-w-2xl text-sm leading-7 text-white/58">{group.description}</p>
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
                    transition={{ delay: index * 0.03 }}
                  >
                    <GlassCard className="group h-full p-6">
                      <div className="flex h-full flex-col gap-4">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] border border-cyan-300/15 bg-gradient-to-br from-cyan-400/10 via-blue-500/10 to-violet-500/10 text-cyan-100 transition group-hover:border-cyan-300/35 group-hover:shadow-[0_0_28px_rgba(59,130,246,0.18)]">
                            <Icon size={22} />
                          </div>
                          <h3 className="text-lg font-semibold leading-tight text-white sm:text-xl">{item.title}</h3>
                        </div>
                        <p className="text-base leading-8 text-white/66">{item.description}</p>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
