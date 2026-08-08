import { Container } from '../ui/Container';

export const CalculatorSection = () => {
  return (
    <section className="py-24 bg-dark text-white">
      <Container>
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-h2 mb-4">Узнайте стоимость двери под ключ</h2>
          <p className="text-metal text-body">
            Дверь, монтаж, доставка и отделка — в одном расчёте. Без скрытых платежей.
          </p>
        </div>

        <div className="max-w-xl mx-auto bg-white/5 border border-metal/20 rounded-xl p-8 backdrop-blur-sm">
          
          {/* Строки расчёта */}
          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center pb-4 border-b border-metal/20">
              <span className="text-metal">Дверь</span>
              <span className="text-metal">[Расчёт]</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-metal/20">
              <span className="text-metal">Монтаж</span>
              <span className="text-metal">[Расчёт]</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-metal/20">
              <span className="text-metal">Доставка</span>
              <span className="text-metal">[Расчёт]</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-metal/20">
              <span className="text-metal">Отделка</span>
              <span className="text-metal">[Расчёт]</span>
            </div>
          </div>

          {/* Итого */}
          <div className="flex justify-between items-center mb-8">
            <span className="text-lg font-semibold">Итоговая стоимость</span>
            <span className="text-2xl font-bold text-accent">[Сумма]</span>
          </div>

          <button className="btn-primary w-full">Получить точный расчёт</button>
          
        </div>
      </Container>
    </section>
  );
};
