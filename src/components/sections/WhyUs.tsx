import { Container } from '../ui/Container';

const items = [
  { 
    title: 'Поможем выбрать', 
    desc: 'Не нужно самостоятельно разбираться в десятках характеристик.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="12" r="10"></circle>
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
      </svg>
    )
  },
  { 
    title: 'Считаем весь заказ', 
    desc: 'Дверь, монтаж, доставка и отделка — в одной смете.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="4" y="2" width="16" height="20" rx="2"></rect>
        <line x1="8" y1="6" x2="16" y2="6"></line>
        <line x1="8" y1="10" x2="8" y2="10"></line>
        <line x1="12" y1="10" x2="12" y2="10"></line>
        <line x1="16" y1="10" x2="16" y2="10"></line>
        <line x1="8" y1="14" x2="8" y2="14"></line>
        <line x1="12" y1="14" x2="12" y2="14"></line>
        <line x1="16" y1="14" x2="16" y2="14"></line>
        <line x1="8" y1="18" x2="12" y2="18"></line>
      </svg>
    )
  },
  { 
    title: 'Профессиональный монтаж', 
    desc: 'Устанавливаем по технологии, без скрытых дефектов.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
      </svg>
    )
  },
  { 
    title: 'Один заказ — один процесс', 
    desc: 'Клиент не ищет отдельно товар и монтажника.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
      </svg>
    )
  },
];

export const WhyUs = () => {
  return (
    <section className="py-24 bg-surface border-y border-border">
      <Container>
        <h2 className="text-h2 mb-12 max-w-3xl">Вы получаете не просто дверь</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, idx) => (
            <div key={idx} className="bg-background p-8 rounded-lg border border-border transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              {/* Контейнер иконки с акцентным цветом при наведении */}
              <div className="w-12 h-12 rounded-md border border-border bg-surface flex items-center justify-center text-primary mb-6 transition-colors duration-300 group-hover:bg-accent group-hover:text-white group-hover:border-accent">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
              <p className="text-secondary text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
