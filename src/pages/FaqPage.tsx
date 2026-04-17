import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Seo } from '../components/Seo';
import { GlassCard, SectionTitle } from '../components/Glass';
import { faqItems } from '../data';

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Seo title="FAQ | Velnox" description="常見問題 Accordion 展開收合。" path="/faq" />
      <SectionTitle
        eyebrow="FAQ"
        title="常見問題"
        description="先把客戶最在意的問題回答掉，讓聯絡前的阻力盡可能降低。"
      />
      <GlassCard className="mt-8 p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {['報價透明', '修改節點清楚', '交付與維護可延伸'].map((item) => (
            <div key={item} className="rounded-[18px] border border-white/8 bg-white/5 px-4 py-3 text-sm text-white/74">
              {item}
            </div>
          ))}
        </div>
      </GlassCard>
      <div className="mt-10 grid gap-4">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <GlassCard key={item.question} className="overflow-hidden p-0">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="focus-ring flex w-full items-center justify-between gap-4 p-6 text-left"
              >
                <h3 className="text-base font-semibold text-white sm:text-lg">{item.question}</h3>
                <ChevronDown className={`shrink-0 text-gold-200 transition ${isOpen ? 'rotate-180' : ''}`} size={20} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="border-t border-white/8 px-6 pb-6"
                  >
                    <p className="pt-5 text-sm leading-7 text-white/68">{item.answer}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
