import { ArrowRight, Leaf, Recycle, ShieldAlert } from 'lucide-react';
import { IMAGES, type NavPage, type WasteCategoryId } from '../data/wasteData';
import { ResilientImage } from './ResilientImage';

interface AboutViewProps {
  onNavigate: (page: NavPage) => void;
  onOpenCategory: (category: WasteCategoryId) => void;
}

const PILLARS = [
  {
    number: '01',
    icon: Leaf,
    title: 'Cut landfill methane with clean organic sorting',
    description:
      'When food scraps and fruit peels are trapped beneath dry trash without oxygen, they release methane—a potent greenhouse gas. Separating wet waste lets compost facilities return those nutrients to living soil instead.',
  },
  {
    number: '02',
    icon: Recycle,
    title: 'Protect paper, glass, and plastic from contamination',
    description:
      'A single unwashed drink bottle or greasy food box can spoil an entire bag of clean paper fiber. Rinsing containers and keeping dry waste dry allows recycling plants to reclaim materials into new products.',
  },
  {
    number: '03',
    icon: ShieldAlert,
    title: 'Contain toxic e-waste and recover scarce metals',
    description:
      'Batteries, phones, and circuit boards hold heavy metals and reactive lithium cells that threaten soil, water, and waste-collection trucks. Dedicated e-waste drop-offs keep toxins contained while recovering copper, gold, and cobalt.',
  },
];

const THREE_STEPS = [
  {
    step: '01',
    title: 'Pause for two seconds',
    detail: 'Glance at the material before dropping it—especially on coffee cups, food wrappers, and tangled cables.',
  },
  {
    step: '02',
    title: 'Separate mixed pieces',
    detail: 'Split a clean pizza box lid from a greasy base, remove plastic produce stickers, and take batteries out of old gadgets.',
  },
  {
    step: '03',
    title: 'Empty and keep dry',
    detail: 'Drain bottles, rinse sticky cans lightly, and store dead batteries in a dry cup until visiting a campus or local drop-off.',
  },
];

export function AboutView({ onNavigate, onOpenCategory }: AboutViewProps) {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-16">
      {/* Header Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
          <p className="text-sm font-semibold text-[#1F6E4A]">About BinWise</p>
          <h1 className="font-display text-3xl sm:text-[2.7rem] font-bold tracking-tight text-[#162B20] leading-[1.08]">
            Why Waste Segregation Matters Every Day
          </h1>
          <p className="text-[15px] sm:text-base text-[#4F6357] leading-relaxed">
            Most people want to sort waste properly—they simply hesitate in front of
            the bin. Mixed bins ruin usable recyclables, waste landfill space, and
            put hazardous batteries in places they were never meant to go.
          </p>
          <p className="text-[15px] sm:text-base text-[#4F6357] leading-relaxed">
            BinWise was created to give students and everyday households clear,
            practical guidance in plain language, right at the moment a decision is
            made.
          </p>
          <div className="pt-2">
            <p className="font-display font-semibold text-lg text-[#1F6E4A]">
              Sort Smart. Live Green.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] rounded-3xl overflow-hidden border border-[#DDE3D8] bg-[#EDF3EC]">
          <ResilientImage
            src={IMAGES.campus}
            alt="Students walking across a bright green university courtyard carrying reusable bottles and canvas tote bags"
            fallbackTitle="Sustainable Campus Communities"
            className="w-full h-full object-cover lg:absolute lg:inset-0"
          />
        </div>
      </section>

      {/* Three Core Reasons */}
      <section className="space-y-8" aria-labelledby="pillars-heading">
        <div className="max-w-xl space-y-2">
          <h2
            id="pillars-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[#162B20]"
          >
            Three ways proper sorting protects our environment
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.number}
                className="bg-white rounded-3xl border border-[#DDE3D8] p-6 sm:p-7 flex flex-col space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-2xl bg-[#EAF5EE] text-[#1F6E4A] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#617368]">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-[#162B20]">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#4F6357] leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Simple 3-Step Habit */}
      <section className="bg-[#EDF3EC] rounded-3xl border border-[#D4E2D3] p-7 sm:p-10 space-y-8">
        <div className="max-w-xl space-y-1.5">
          <p className="text-sm font-semibold text-[#1F6E4A]">Everyday Habit</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#162B20]">
            The 3-step sorting routine
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {THREE_STEPS.map((item) => (
            <div key={item.step} className="space-y-2">
              <span className="font-mono text-sm tabular-nums font-medium text-[#1F6E4A]">
                {item.step}.
              </span>
              <h3 className="text-lg font-semibold text-[#162B20]">{item.title}</h3>
              <p className="text-sm text-[#3F5347] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Note About Current Preview & Navigation Actions */}
      <section className="border-t border-[#DDE3D8] pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-2">
          <h2 className="text-xl font-semibold text-[#162B20]">
            About BinWise
          </h2>
          <p className="text-sm sm:text-[15px] text-[#4F6357] leading-relaxed max-w-2xl">
            BinWise classifies items in real time through a secure server-side AI
            service across five waste streams: Wet / Biodegradable Waste, Dry
            Recyclable Waste, Dry Non-Recyclable / Residual Waste, E-Waste, and
            Hazardous / Special Waste. Use text search, photo identification,
            Explore Waste, Campus Mode, the Waste Wise Challenge, and your private
            browser Search History to build smarter sorting habits every day.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            Explore Waste
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('guide')}
            className="px-5 py-3 rounded-xl bg-white border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-semibold text-[#162B20] transition-colors whitespace-nowrap"
          >
            Browse Waste Guide
          </button>
        </div>
      </section>
    </div>
  );
}
