import { Container } from '../ui/Container';

export const FinalCta = () => {
  return (
    <section className="py-32 bg-dark text-white">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-h2 mb-6">Давайте подберём дверь под ваш дом</h2>
          <p className="text-metal text-body mb-10 max-w-xl mx-auto">
            Ответьте на несколько вопросов — и мы поможем определить подходящий вариант и следующий шаг.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="btn-primary">Подобрать дверь</button>
            <button className="btn-secondary bg-transparent border-metal text-white hover:bg-white hover:text-dark">Получить расчёт</button>
          </div>
        </div>
      </Container>
    </section>
  );
};
