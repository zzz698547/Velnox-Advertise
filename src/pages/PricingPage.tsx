import { motion } from 'framer-motion';
import { CheckCircle2, Slash } from 'lucide-react';
import { Seo } from '../components/Seo';
import { ButtonLink } from '../components/Button';
import { GlassCard, SectionTitle } from '../components/Glass';
import { pricing } from '../data';

const priceTableRows = [
  {
    level: '入門',
    type: '品牌形象 / 單頁詢價站',
    scope: '適合品牌介紹、服務總覽、聯絡表單與基本 SEO',
    range: 'NT$ 38,000 - 68,000',
    turnaround: '2 - 4 週',
  },
  {
    level: '標準',
    type: '多頁成交型網站',
    scope: '適合案例展示、FAQ、CTA 動線與完整詢價流程',
    range: 'NT$ 88,000 - 180,000',
    turnaround: '3 - 6 週',
  },
  {
    level: '進階',
    type: '客製系統 / 後台',
    scope: '適合會員、權限、訂單、通知、API 串接與內部管理',
    range: 'NT$ 220,000 - 450,000+',
    turnaround: '6 - 10 週',
  },
  {
    level: '企業',
    type: '企業級整合專案',
    scope: '適合跨系統整合、自動化流程、資料中心與多角色後台',
    range: 'NT$ 500,000+',
    turnaround: '依規模報價',
  },
];

const fitNotes = [
  {
    title: '適合誰',
    icon: CheckCircle2,
    items: ['想快速建立成交型網站', '想先確認預算級距', '需要案例 / FAQ / 表單的完整漏斗', '想把網站做成可擴充系統骨架'],
  },
  {
    title: '不適合誰',
    icon: Slash,
    items: ['只想要單純模板套版', '沒有明確目標與內容', '預算與需求都完全未定', '希望一次做完所有功能但不分階段'],
  },
];

export function PricingPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Seo title="價格 | Velnox" description="區間式價格卡片與 hover 動畫。" path="/pricing" />
      <SectionTitle
        eyebrow="Pricing"
        title="價格區間"
        description="用透明的區間制先篩選客戶，減少來回詢價成本，也讓成交前更容易建立期待。"
      />

      <GlassCard className="mt-10 p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-100/70">Price Table</p>
            <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">區間價目表</h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/65">
              這份表格用來快速對齊需求規模與預算級距，實際報價會依功能複雜度、頁面數量、整合項目與時程微調。
            </p>
          </div>
          <div className="rounded-full border border-cyan-300/18 bg-cyan-400/8 px-4 py-2 text-xs font-semibold tracking-[0.24em] text-cyan-100/75">
            透明區間制
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {fitNotes.map((note) => {
            const Icon = note.icon;
            return (
              <GlassCard key={note.title} className="p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-cyan-300/15 bg-cyan-400/10 text-cyan-100">
                    <Icon size={18} />
                  </div>
                  <p className="text-lg font-semibold text-white">{note.title}</p>
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {note.items.map((item) => (
                    <div key={item} className="rounded-[16px] border border-white/8 bg-white/5 px-4 py-3 text-sm leading-7 text-white/68">
                      {item}
                    </div>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>

        <div className="mt-8 hidden overflow-hidden rounded-[20px] border border-white/10 lg:block">
          <div className="grid grid-cols-12 bg-white/6 px-4 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
            <div className="col-span-2">等級</div>
            <div className="col-span-3">類型</div>
            <div className="col-span-3">適合需求</div>
            <div className="col-span-2">區間價格</div>
            <div className="col-span-2 text-right">預估工期</div>
          </div>
          <div className="divide-y divide-white/8">
            {priceTableRows.map((row, index) => (
              <motion.div
                key={row.type}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className={`grid grid-cols-12 gap-4 px-4 py-5 ${index % 2 === 0 ? 'bg-white/[0.02]' : 'bg-transparent'}`}
              >
                <div className="col-span-12 sm:col-span-2">
                  <span className="inline-flex rounded-full border border-cyan-300/18 bg-cyan-400/10 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-cyan-100">
                    {row.level}
                  </span>
                </div>
                <div className="col-span-12 sm:col-span-3">
                  <p className="text-sm font-semibold text-white">{row.type}</p>
                </div>
                <div className="col-span-12 sm:col-span-3">
                  <p className="text-sm leading-7 text-white/68">{row.scope}</p>
                </div>
                <div className="col-span-7 sm:col-span-2">
                  <p className="text-sm font-semibold text-gold-100">{row.range}</p>
                </div>
                <div className="col-span-5 text-right sm:col-span-2">
                  <p className="text-sm text-white/68">{row.turnaround}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:hidden">
          {priceTableRows.map((row, index) => (
            <motion.div
              key={row.type}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.04 }}
            >
              <GlassCard className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex rounded-full border border-cyan-300/18 bg-cyan-400/10 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-cyan-100">
                    {row.level}
                  </span>
                  <p className="text-sm font-semibold text-gold-100">{row.range}</p>
                </div>
                <h4 className="mt-4 text-lg font-semibold text-white">{row.type}</h4>
                <p className="mt-3 text-sm leading-7 text-white/68">{row.scope}</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-4">
                  <span className="text-xs uppercase tracking-[0.22em] text-white/45">預估工期</span>
                  <span className="text-sm text-white/70">{row.turnaround}</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {pricing.map((tier) => (
          <motion.div
            key={tier.title}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.25 }}
            className={tier.highlighted ? 'lg:-mt-4' : ''}
          >
            <GlassCard className={`h-full p-7 ${tier.highlighted ? 'gold-outline border-gold-300/30' : ''}`}>
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-white">{tier.title}</h3>
                  {tier.highlighted ? (
                    <span className="rounded-full border border-gold-300/30 bg-gold-300/10 px-3 py-1 text-xs text-gold-100">
                      Popular
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 text-2xl font-bold text-gold-100">{tier.range}</p>
                <p className="mt-4 text-sm leading-7 text-white/68">{tier.description}</p>
                <div className="mt-6 grid gap-3">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 text-sm text-white/74">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <ButtonLink to="/contact" className="w-full justify-center">
                    諮詢這個方案
                  </ButtonLink>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
