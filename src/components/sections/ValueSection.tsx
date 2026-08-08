import { Container } from '../ui/Container';

export const ValueSection = () => {
  return (
    <section className="py-24">
      <Container>
        <div className="max-w-3xl mb-16">
          <h2 className="text-h2 mb-6">
            Цена двери — ещё не цена готового входа
          </h2>
          <p className="text-secondary text-body">
            Стоимость может зависеть от монтажа, доставки, демонтажа, особенностей проёма и отделки. Мы помогаем посчитать заказ целиком, а не оставляем клиента разбираться с дополнительными расходами самостоятельно.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Блок "Самостоятельно" */}
          <div className="bg-surface border border-border p-8 md:p-10 rounded-lg">
            <h3 className="text-h3 mb-8 text-secondary">Самостоятельно</h3>
            <ul className="space-y-4 text-body">
              <li className="flex items-center text-metal">
                <span className="w-2 h-2 bg-metal rounded-full mr-4"></span>
                Дверь
              </li>
              <li className="flex items-center text-metal">
                <span className="w-2 h-2 bg-metal rounded-full mr-4"></span>
                Поиск монтажника
              </li>
              <li className="flex items-center text-metal">
                <span className="w-2 h-2 bg-metal rounded-full mr-4"></span>
                Доставка
              </li>
              <li className="flex items-center text-metal">
                <span className="w-2 h-2 bg-metal rounded-full mr-4"></span>
                Отделка
              </li>
              <li className="flex items-center text-metal">
                <span className="w-2 h-2 bg-metal rounded-full mr-4"></span>
                Непредвиденные расходы
              </li>
            </ul>
          </div>

          {/* Блок "С нами" (Тёмный) */}
          <div className="bg-dark text-white p-8 md:p-10 rounded-lg">
            <h3 className="text-h3 mb-8 text-white">С нами</h3>
            <ul className="space-y-4 text-body">
              <li className="flex items-center text-background">
                <span className="w-2 h-2 bg-accent rounded-full mr-4"></span>
                Подбор
              </li>
              <li className="flex items-center text-background">
                <span className="w-2 h-2 bg-accent rounded-full mr-4"></span>
                Замер
              </li>
              <li className="flex items-center text-background">
                <span className="w-2 h-2 bg-accent rounded-full mr-4"></span>
                Дверь
              </li>
              <li className="flex items-center text-background">
                <span className="w-2 h-2 bg-accent rounded-full mr-4"></span>
                Доставка
              </li>
              <li className="flex items-center text-background">
                <span className="w-2 h-2 bg-accent rounded-full mr-4"></span>
                Монтаж
              </li>
              <li className="flex items-center text-background">
                <span className="w-2 h-2 bg-accent rounded-full mr-4"></span>
                Готовый результат
              </li>
            </ul>
          </div>

        </div>
      </Container>
    </section>
  );
};
