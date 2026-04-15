import { motion } from 'framer-motion';
import { Clock3 } from 'lucide-react';
import { Seo } from '../components/Seo';
import { GlassCard, SectionTitle } from '../components/Glass';
import { timeline } from '../data';

export function ProcessPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Seo title="開發流程 | Velnox" description="7 步驟開發流程時間軸。" path="/process" />
      <SectionTitle
        eyebrow="Process"
        title="開發流程"
        description="把專案拆成清楚的 7 個階段，讓合作過程更像專案管理，而不是憑感覺推進。"
      />
      <div className="mt-10 grid gap-4">
        {timeline.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: index * 0.05 }}
          >
            <GlassCard className="p-6">
              <div className="grid gap-4 md:grid-cols-[120px_1fr_120px] md:items-center">
                <div className="flex items-center gap-3 text-gold-200">
                  <Clock3 size={18} />
                  <span className="text-sm font-semibold uppercase tracking-[0.24em]">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-white/68">{step.description}</p>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-xs uppercase tracking-[0.28em] text-gold-200/55">Duration</p>
                  <p className="mt-2 text-sm font-medium text-white/80">{step.duration}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
