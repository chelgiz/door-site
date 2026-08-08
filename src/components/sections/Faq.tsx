import { useState } from 'react';
import { Container } from '../ui/Container';

const faqItems = [
  { 
    q: 'Сколько стоит установка?', 
    a: 'Точную стоимость монтажа можно назвать после замера, так как она зависит от особенностей проёма. Оставьте заявку, и мы рассчитаем это бесплатно.' 
  },
  { 
    q: 'Можно ли установить дверь в существующий проём?', 
    a: 'Да, в большинстве случаев это возможно. Наш специалист оценит состояние проёма при замере.' 
  },
  { 
    q: 'Делаете ли вы замер?', 
    a: 'Да, замер является обязательным этапом. Это гарантирует точное соответствие двери и качественный монтаж.' 
  },
  { 
    q: 'Есть ли доставка?', 
    a: 'Да, мы берём на себя организацию доставки двери до вашего объекта.' 
  },
  { 
    q: 'Можно ли заказать дверь без монтажа?', 
    a: 'Наш основной формат — продажа под ключ для гарантии качества, но индивидуальные условия можно обсудить с менеджером.' 
  },
  { 
    q: 'Сколько занимает установка?', 
    a: 'В среднем стандартный монтаж занимает один рабочий день. Сроки могут меняться в зависимости от сложности работ.' 
  },
  { 
    q: 'Что входит в отделку?', 
    a: 'Отделка включает в себя приведение проёма в порядок с внутренней и внешней стороны (наличники, доборы и т.д.). Детали обсуждаются на этапе расчёта.' 
  },
  { 
    q: 'Как формируется итоговая стоимость?', 
    a: 'Стоимость складывается из цены самой двери, стоимости монтажных работ, доставки и, при необходимости, отделки.' 
  },
];

export const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-surface border-t border-border">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-h2 mb-12 text-center">Частые вопросы</h2>
          
          <div className="space-y-4">
            {faqItems.map((item, idx) => (
              <div key={idx} className="border border-border rounded-lg overflow-hidden bg-background">
                <button
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus:ring-2 focus:ring-accent focus:ring-inset"
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  aria-expanded={openIndex === idx}
                >
                  <span className="font-semibold text-lg pr-4">{item.q}</span>
                  <span className={`text-accent text-2xl transition-transform ${openIndex === idx ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ease-in-out ${openIndex === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <p className="text-secondary px-6 pb-6">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
