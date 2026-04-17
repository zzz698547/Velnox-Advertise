import { motion } from 'framer-motion';
import { ArrowRight, Clock3, MessageCircleMore, Sparkles, Users2 } from 'lucide-react';
import { GlassCard, SectionTitle } from './Glass';
import type { TimelineStep } from '../types';

type ProcessShowcaseProps = {
  eyebrow?: string;
  title: string;
  description: string;
  steps: TimelineStep[];
};

const participants = [
  { label: '客戶', initials: 'C', tone: 'from-cyan-400 via-blue-500 to-violet-500' },
  { label: 'PM', initials: 'P', tone: 'from-violet-400 via-fuchsia-500 to-pink-500' },
  { label: '設計 / 開發', initials: 'D', tone: 'from-emerald-400 via-cyan-500 to-blue-500' },
];

const journeyStages = ['訪談', '規劃', '設計', '開發', '測試', '交付', '維護'];

export function ProcessShowcase({ eyebrow = 'Process', title, description, steps }: ProcessShowcaseProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <div>
        <SectionTitle eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-10 grid gap-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.04 }}
              className={index % 2 === 1 ? 'md:pl-10' : 'md:pr-10'}
            >
              <GlassCard className="p-6">
                <div className="grid gap-4 md:grid-cols-[92px_1fr_104px] md:items-center">
                  <div className="flex items-center gap-3 text-cyan-100">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-400/10 text-cyan-100">
                      <Clock3 size={18} />
                    </span>
                    <span className="text-sm font-semibold uppercase tracking-[0.28em]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className={`max-w-2xl ${index % 2 === 1 ? 'md:ml-auto md:text-right' : ''}`}>
                    <div className={`flex items-center gap-2 ${index % 2 === 1 ? 'md:justify-end' : ''}`}>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/55">
                        Step {index + 1}
                      </span>
                      <span className="text-xs text-cyan-100/60">{index === 0 ? 'Start' : index === steps.length - 1 ? 'Launch' : 'Progress'}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/65">{step.description}</p>
                  </div>
                  <p className={`text-sm text-white/55 ${index % 2 === 1 ? 'md:text-left' : 'md:text-right'}`}>{step.duration}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="lg:sticky lg:top-24">
        <GlassCard className="overflow-hidden p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-100/60">Live Collaboration</p>
              <h3 className="mt-2 text-2xl font-bold text-white">合作節奏一目了然</h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-cyan-100">
              <MessageCircleMore size={20} />
            </div>
          </div>

          <div className="mt-6 grid gap-4 rounded-[24px] border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/45">Project Rhythm</p>
                <p className="mt-2 text-base font-semibold text-white">先聊需求，再定方向，最後漂亮交付</p>
              </div>
              <div className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-100">
                On Track
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
              {journeyStages.map((stage, index) => (
                <div
                  key={stage}
                  className={`flex flex-col items-center gap-2 rounded-[16px] border px-2 py-3 text-center transition ${
                    index < 3
                      ? 'border-cyan-300/18 bg-cyan-400/10 text-white'
                      : 'border-white/8 bg-black/18 text-white/62'
                  }`}
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-semibold">
                    {index + 1}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">{stage}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {participants.map((person) => (
                <div key={person.label} className="flex flex-col items-center gap-2 rounded-[20px] border border-white/8 bg-black/20 px-3 py-4 text-center">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${person.tone} text-sm font-bold text-white shadow-[0_0_28px_rgba(59,130,246,0.22)]`}>
                    {person.initials}
                  </div>
                  <p className="text-sm font-semibold text-white">{person.label}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 text-white shadow-[0_0_24px_rgba(59,130,246,0.25)]">
                  <Users2 size={16} />
                </div>
                <div className="rounded-[18px] rounded-tl-md border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/74">
                  你提供需求，我們幫你拆成最簡單、最能成交的版本。
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <div className="max-w-[85%] rounded-[18px] rounded-tr-md border border-cyan-300/15 bg-cyan-400/10 px-4 py-3 text-sm text-white/78">
                  會先確認目標、功能、預算，再進入設計與開發，不會一開始就亂做。
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-cyan-100">
                  <Sparkles size={16} />
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 via-fuchsia-500 to-pink-500 text-white">
                  <MessageCircleMore size={16} />
                </div>
                <div className="rounded-[18px] rounded-tl-md border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/74">
                  每個節點都有確認點，讓你知道現在進度在哪裡。
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[18px] border border-cyan-300/15 bg-cyan-400/10 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-cyan-100/55">安心感</p>
              <p className="mt-2 text-sm leading-7 text-white/70">每一步都有確認點，不會做到一半才發現方向錯了。</p>
            </div>
            <div className="rounded-[18px] border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">完成度</p>
              <p className="mt-2 text-sm leading-7 text-white/70">交付前完整測試與調整，讓上線更穩。</p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between rounded-[18px] border border-white/10 bg-white/5 px-4 py-3">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">Flow Preview</p>
              <p className="mt-1 text-sm font-semibold text-white">從確認到交付，整段流程都看得見。</p>
            </div>
            <ArrowRight size={16} className="text-cyan-100/70" />
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
