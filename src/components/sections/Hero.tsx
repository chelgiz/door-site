import { Container } from '../ui/Container';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export const Hero = () => {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="pt-12 md:pt-24 pb-16 md:pb-24">
      <Container>
        <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          
          {/* Левая колонка - Текст */}
          <div className="order-2 lg:order-1">
            <h1 className="text-h1 mb-6 max-w-2xl">
              Входная дверь, которую устанавливаем под ключ
            </h1>
            <p className="text-secondary text-body max-w-xl mb-8">
              Подберём дверь под ваш дом, проём и бюджет. Доставка, монтаж и отделка — в одном заказе.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <button className="btn-primary">Подобрать дверь за 2 минуты</button>
              <button className="btn-secondary">Рассчитать стоимость</button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-metal">
              <span>Консультация специалиста</span>
              <span className="text-border">•</span>
              <span>Замер</span>
              <span className="text-border">•</span>
              <span>Доставка</span>
              <span className="text-border">•</span>
              <span>Монтаж</span>
              <span className="text-border">•</span>
              <span>Отделка</span>
            </div>
          </div>

          {/* Правая колонка - Изображение (Временное реальное фото) */}
          <div className="order-1 lg:order-2">
            <div className="aspect-[4/5] w-full rounded-lg overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?q=80&w=1887&auto=format&fit=crop" 
                alt="Премиальная входная дверь" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};
