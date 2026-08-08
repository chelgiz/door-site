import { Container } from '../ui/Container';

const advantages = [
  'Полный заказ под ключ',
  'Профессиональная установка',
  'Прозрачный расчёт',
  'Помощь специалиста'
];

export const TrustStrip = () => {
  return (
    <section className="border-y border-border bg-surface">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {advantages.map((item, idx) => (
            <div key={idx} className="p-6 md:p-8 text-center md:text-left">
              <p className="font-semibold text-sm md:text-base text-primary">{item}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
