import { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  HelpCircle,
  Leaf,
  Lightbulb,
  Recycle,
  Scale,
} from 'lucide-react';
import { usePreferences } from '../contexts/PreferencesContext';
import {
  CONFUSION_EXPLAINERS,
  LEARNING_CARDS,
  type LearningCardType,
} from '../data/learningContent';
import { getCategoryStyles } from './CategoryMeta';

function getLearningCardMeta(type: LearningCardType) {
  switch (type) {
    case 'fact':
      return { icon: Recycle, surface: 'bg-[#E8F3F6]', text: 'text-[#1A5E73]', border: 'border-[#C3DCE4]' };
    case 'myth':
      return { icon: Scale, surface: 'bg-[#FBF1E3]', text: 'text-[#8C510E]', border: 'border-[#E9D2B0]' };
    case 'mistake':
      return { icon: AlertTriangle, surface: 'bg-[#FCECE9]', text: 'text-[#8E2A1B]', border: 'border-[#E7BDB5]' };
    case 'material':
      return { icon: BookOpen, surface: 'bg-[#F2F0E6]', text: 'text-[#434B46]', border: 'border-[#D8DDD5]' };
    case 'tip':
      return { icon: Lightbulb, surface: 'bg-[#EAF5EE]', text: 'text-[#1E6B42]', border: 'border-[#C6E2CF]' };
    case 'awareness':
      return { icon: Leaf, surface: 'bg-[#EDF3EC]', text: 'text-[#1F6E4A]', border: 'border-[#D4E2D3]' };
  }
}

export function LearningHubSection() {
  const { language, t } = usePreferences();
  const [openId, setOpenId] = useState<string>(CONFUSION_EXPLAINERS[0].id);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-20">
      {/* Why Is This Confusing? */}
      <section
        id="why-confusing"
        aria-labelledby="confusion-heading"
        className="scroll-mt-24 space-y-6"
      >
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#8C510E] inline-flex items-center gap-2">
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            {t.confusion.eyebrow}
          </p>
          <h2
            id="confusion-heading"
            className="font-display text-2xl sm:text-[2rem] font-bold tracking-tight text-[#162B20]"
          >
            {t.confusion.heading}
          </h2>
          <p className="text-sm sm:text-[15px] text-[#4F6357] leading-relaxed">
            {t.confusion.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CONFUSION_EXPLAINERS.map((item) => {
            const copy = language === 'kn' ? item.kn : item.en;
            const styles = getCategoryStyles(item.categoryId);
            const Icon = styles.icon;
            const isOpen = openId === item.id;

            return (
              <article
                key={item.id}
                className={`bg-white rounded-2xl border transition-colors overflow-hidden ${
                  isOpen ? 'border-[#1F6E4A]/60 shadow-soft' : 'border-[#DDE3D8]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="w-full p-5 flex items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F6E4A]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${styles.surface} ${styles.text}`}
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-[15px] sm:text-base font-semibold text-[#162B20] leading-snug">
                      {copy.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#617368] shrink-0 mt-1 transition-transform ${
                      isOpen ? 'rotate-180 text-[#1F6E4A]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="animate-settle px-5 pb-5 pl-[4.5rem] space-y-2.5 text-sm text-[#3F5347] leading-relaxed">
                    <p>{copy.answer}</p>
                    <p className="text-xs text-[#617368]">
                      <strong className="font-semibold text-[#162B20]">
                        {language === 'kn' ? 'ಉದಾಹರಣೆ: ' : 'Example: '}
                      </strong>
                      {copy.example}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Environmental Learning Cards */}
      <section
        id="learning-cards"
        aria-labelledby="learning-cards-heading"
        className="scroll-mt-24 space-y-6"
      >
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#1F6E4A] inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            {t.learningCards.eyebrow}
          </p>
          <h2
            id="learning-cards-heading"
            className="font-display text-2xl sm:text-[2rem] font-bold tracking-tight text-[#162B20]"
          >
            {t.learningCards.heading}
          </h2>
          <p className="text-sm sm:text-[15px] text-[#4F6357] leading-relaxed">
            {t.learningCards.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LEARNING_CARDS.map((card) => {
            const copy = language === 'kn' ? card.kn : card.en;
            const meta = getLearningCardMeta(card.type);
            const Icon = meta.icon;

            return (
              <article
                key={card.id}
                className="card-lift bg-white rounded-3xl border border-[#DDE3D8] shadow-soft p-6 flex flex-col gap-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${meta.surface} ${meta.text}`}
                    aria-hidden="true"
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className={`text-xs font-semibold ${meta.text}`}>
                    {copy.badge}
                  </span>
                </div>

                <h3 className="text-base sm:text-[1.05rem] font-bold text-[#162B20] leading-snug">
                  {copy.title}
                </h3>

                <p className="text-sm text-[#4F6357] leading-relaxed flex-1">
                  {copy.body}
                </p>

                {copy.extra && (
                  <p className="pt-3 border-t border-[#EAECE4] text-xs text-[#3F5347] leading-relaxed">
                    {copy.extra}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
