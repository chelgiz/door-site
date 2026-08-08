import { Container } from '../ui/Container';

const steps = [
  { num: '01', title: 'Подбор', desc: 'Поможем выбрать дверь под ваш дом и задачи.' },
  { num: '02', title: 'Замер', desc: 'Бесплатно выезжаем и снимаем точные размеры проёма.' },
  { num: '03', title: 'Расчёт', desc: 'Формируем прозрачную смету на дверь и все работы.' },
  { num: '04', title: 'Доставка', desc: 'Привозим дверь в удобное время, бережно и аккуратно.' },
  { num: '05', title: 'Монтаж и отделка', desc: 'Устанавливаем под ключ и убираем за собой.' },
];

export const HowItWorks = () => {
  return (
    <section id="how" className="py-24 bg-surface border-y border-border">
      <Container>
        <h2 className="text-h2 mb-16 max-w-3xl">От выбора до установленной двери — без лишних хлопот</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="text-accent font-bold text-sm mb-4">{step.num}</div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-secondary text-sm">{step.desc}</p>
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-2 left-[20%] w-[80%] h-px bg-border"></div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
