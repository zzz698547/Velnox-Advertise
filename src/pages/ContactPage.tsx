import { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { ArrowRight, MessageSquareMore } from 'lucide-react';
import { Seo } from '../components/Seo';
import { GlassCard, SectionTitle } from '../components/Glass';
import { ButtonLink } from '../components/Button';
import { EMAIL_ADDRESS, LINE_URL, PHONE_NUMBER, contactChannels } from '../data';
import { sendContact } from '../lib/contact';

const contactSchema = z.object({
  name: z.string().min(2, '請輸入姓名'),
  company: z.string().min(2, '請輸入公司或品牌名稱'),
  contactMethod: z.string().min(2, '請填寫聯絡方式'),
  lineId: z.string().optional(),
  email: z.string().email('請輸入有效 Email'),
  projectType: z.string().min(1, '請選擇需求類型'),
  budget: z.string().min(1, '請選擇預算區間'),
  launchTime: z.string().min(1, '請選擇預計上線時間'),
  message: z.string().min(10, '請描述你的需求，至少 10 個字'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const projectTypes = [
  '客製化網站開發',
  '會員系統',
  '電商購物平台',
  '預約 / 報名系統',
  'CRM 客戶管理系統',
  '訂單 / 庫存管理',
  '後台管理系統',
  '自動化流程系統',
  'API 串接服務',
  'LINE 官方整合',
  '表單 / 問卷系統',
  '數據報表系統',
  '客製化企業系統',
];

const budgetOptions = ['NT$ 50,000 - 100,000', 'NT$ 100,000 - 250,000', 'NT$ 250,000 - 500,000', 'NT$ 500,000+'];
const launchOptions = ['1 個月內', '1 - 2 個月', '2 - 3 個月', '3 個月以上'];

export function ContactPage() {
  const [formError, setFormError] = useState('');
  const [openDropdown, setOpenDropdown] = useState<'projectType' | 'budget' | 'launchTime' | null>(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      company: '',
      contactMethod: '',
      lineId: '',
      email: '',
      projectType: '',
      budget: '',
      launchTime: '',
      message: '',
    },
  });
  const selectedProjectType = watch('projectType');
  const selectedBudget = watch('budget');
  const selectedLaunchTime = watch('launchTime');

  const onSubmit = async (values: ContactFormValues) => {
    setFormError('');
    try {
      await sendContact({
        name: values.name,
        company: values.company,
        contactMethod: values.contactMethod,
        lineId: values.lineId || '-',
        email: values.email,
        projectType: values.projectType,
        budget: values.budget,
        launchTime: values.launchTime,
        message: [
          values.message,
        ].join('\n'),
      });
      setShowSuccessToast(true);
      reset();
      window.setTimeout(() => setShowSuccessToast(false), 2600);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : '送出失敗，請稍後再試。');
    }
  };

  const apiHint = useMemo(
    () => '表單已預留 API 串接位置，可後續接 Email / Google Sheets / webhook / LINE Notify。',
    [],
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Seo title="聯絡我們 | Velnox" description="Velnox 高級玻璃感需求表單與 LINE 聯絡。" path="/contact" />

      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionTitle
            eyebrow="Contact"
            title="開始你的專屬系統規劃"
            description="留下基本資訊後，我們可以更快幫你評估功能、時程與預算可行性。"
          />

          <div className="mt-8 grid gap-4">
            <GlassCard className="p-6">
              <p className="text-sm font-semibold text-cyan-100/80">聯絡渠道</p>
              <div className="mt-4 grid gap-3">
                {contactChannels.map((channel) => {
                  const Icon = channel.icon;
                  const detail =
                    channel.label === 'LINE' ? '立即私訊' : channel.label === '電話' ? PHONE_NUMBER : EMAIL_ADDRESS;

                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                      className={`focus-ring flex items-center justify-between rounded-[16px] px-4 py-4 text-sm text-white transition ${
                        channel.label === 'LINE'
                          ? 'border border-cyan-300/15 bg-cyan-400/10 hover:border-cyan-300/30 hover:bg-cyan-400/14'
                          : 'border border-white/10 bg-white/5 hover:border-cyan-300/30 hover:bg-white/8'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-[14px] ${
                            channel.label === 'LINE'
                              ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white'
                              : 'border border-white/10 bg-white/5 text-cyan-100'
                          }`}
                        >
                          <Icon size={18} />
                        </span>
                        <span className="flex flex-col">
                          <span className="font-semibold">{channel.label}</span>
                          <span className="text-xs text-white/55">{detail}</span>
                        </span>
                      </span>
                      <ArrowRight size={16} className="text-white/55" />
                    </a>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <p className="text-sm font-semibold text-cyan-100/80">表單說明</p>
              <p className="mt-3 text-sm leading-7 text-white/66">{apiHint}</p>
            </GlassCard>
          </div>
        </div>

        <GlassCard className="p-6 sm:p-8">
          <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
            {formError ? (
              <div className="rounded-[18px] border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-100">
                {formError}
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="姓名" error={errors.name?.message}>
                <input {...register('name')} className={inputClass} placeholder="王先生 / 林小姐" />
              </Field>
              <Field label="公司 / 品牌名稱" error={errors.company?.message}>
                <input {...register('company')} className={inputClass} placeholder="Velnox Co." />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="聯絡方式" error={errors.contactMethod?.message}>
                <input {...register('contactMethod')} className={inputClass} placeholder="電話 / LINE / WhatsApp" />
              </Field>
              <Field label="LINE ID" error={errors.lineId?.message}>
                <input {...register('lineId')} className={inputClass} placeholder="your_line_id" />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Email" error={errors.email?.message}>
                <input {...register('email')} className={inputClass} placeholder="hello@example.com" />
              </Field>
              <DropdownField
                label="需求類型"
                error={errors.projectType?.message}
                open={openDropdown === 'projectType'}
                value={selectedProjectType}
                placeholder="請選擇"
                onToggle={() => setOpenDropdown((current) => (current === 'projectType' ? null : 'projectType'))}
              >
                {projectTypes.map((item) => (
                  <DropdownOption
                    key={item}
                    active={selectedProjectType === item}
                    onClick={() => {
                      setValue('projectType', item, { shouldDirty: true, shouldTouch: true, shouldValidate: true });
                      setOpenDropdown(null);
                    }}
                  >
                    {item}
                  </DropdownOption>
                ))}
              </DropdownField>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <DropdownField
                label="預算區間"
                error={errors.budget?.message}
                open={openDropdown === 'budget'}
                value={selectedBudget}
                placeholder="請選擇"
                onToggle={() => setOpenDropdown((current) => (current === 'budget' ? null : 'budget'))}
              >
                {budgetOptions.map((item) => (
                  <DropdownOption
                    key={item}
                    active={selectedBudget === item}
                    onClick={() => {
                      setValue('budget', item, { shouldDirty: true, shouldTouch: true, shouldValidate: true });
                      setOpenDropdown(null);
                    }}
                  >
                    {item}
                  </DropdownOption>
                ))}
              </DropdownField>

              <DropdownField
                label="預計上線時間"
                error={errors.launchTime?.message}
                open={openDropdown === 'launchTime'}
                value={selectedLaunchTime}
                placeholder="請選擇"
                onToggle={() => setOpenDropdown((current) => (current === 'launchTime' ? null : 'launchTime'))}
              >
                {launchOptions.map((item) => (
                  <DropdownOption
                    key={item}
                    active={selectedLaunchTime === item}
                    onClick={() => {
                      setValue('launchTime', item, { shouldDirty: true, shouldTouch: true, shouldValidate: true });
                      setOpenDropdown(null);
                    }}
                  >
                    {item}
                  </DropdownOption>
                ))}
              </DropdownField>
            </div>

            <Field label="需求說明" error={errors.message?.message}>
              <textarea
                {...register('message')}
                className={`${inputClass} min-h-[220px] resize-y`}
                placeholder="請描述你想做的功能、參考風格、目前流程、需要解決的問題..."
              />
            </Field>

            <button
              type="submit"
              disabled={isSubmitting}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-[14px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-4 text-sm font-semibold text-white shadow-[0_20px_50px_rgba(59,130,246,0.26)] transition hover:scale-[1.01] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? '送出中...' : '送出需求評估'}
              <ArrowRight size={16} />
            </button>

            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/services" className="justify-center">
                查看服務
              </ButtonLink>
              <a
                href={LINE_URL}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-[14px] border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/30 hover:bg-white/8"
              >
                LINE 立即聯絡
                <MessageSquareMore size={16} />
              </a>
            </div>
          </form>
        </GlassCard>
      </div>

      {showSuccessToast ? (
        <div className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
          <div className="flex w-full max-w-sm items-center gap-3 rounded-[20px] border border-emerald-400/20 bg-[#08111e] px-4 py-4 shadow-[0_20px_60px_rgba(2,6,23,0.65)]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-100">
              ✓
            </span>
            <div>
              <p className="text-sm font-semibold text-white">已完成</p>
              <p className="text-xs leading-6 text-white/60">需求評估已送出，並同步通知到 Telegram。</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-white/78">{label}</span>
      {children}
      {error ? <span className="text-xs text-red-200">{error}</span> : null}
    </label>
  );
}

function DropdownField({
  label,
  error,
  value,
  placeholder,
  open,
  onToggle,
  children,
}: {
  label: string;
  error?: string;
  value?: string;
  placeholder: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <span className="text-sm font-medium text-white/78">{label}</span>
      <div className="relative">
        <button
          type="button"
          onClick={onToggle}
          className="focus-ring flex min-h-[52px] w-full items-center justify-between rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white transition hover:border-cyan-300/25 hover:bg-white/8"
        >
          <span className={value ? 'text-white' : 'text-white/35'}>{value || placeholder}</span>
          <span className={`text-white/55 transition ${open ? 'rotate-180' : ''}`}>⌄</span>
        </button>

        {open ? (
          <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 max-h-72 overflow-auto rounded-[18px] border border-white/10 bg-[#09101f] p-2 shadow-[0_24px_60px_rgba(2,6,23,0.9)]">
            {children}
          </div>
        ) : null}
      </div>
      {error ? <span className="text-xs text-red-200">{error}</span> : null}
    </div>
  );
}

function DropdownOption({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-[14px] px-4 py-3 text-left text-sm transition ${
        active ? 'bg-cyan-400/14 text-white' : 'text-white/75 hover:bg-white/8 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}

const inputClass =
  'focus-ring rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-cyan-300/35 focus:bg-white/7 focus:shadow-[0_0_0_1px_rgba(34,211,238,0.18),0_0_32px_rgba(34,211,238,0.12)]';
