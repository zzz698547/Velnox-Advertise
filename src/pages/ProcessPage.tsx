import { Seo } from '../components/Seo';
import { ProcessShowcase } from '../components/ProcessShowcase';
import { timeline } from '../data';

export function ProcessPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Seo title="開發流程 | Velnox" description="7 步驟開發流程時間軸。" path="/process" />
      <ProcessShowcase
        eyebrow="Process"
        title="開發流程"
        description="把專案拆成清楚的 7 個階段，讓合作過程更像專案管理，而不是憑感覺推進。"
        steps={timeline}
      />
    </section>
  );
}
