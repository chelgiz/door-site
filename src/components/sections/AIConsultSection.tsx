import { Container } from '../ui/Container';

export const AIConsultSection = () => {
  return (
    <section className="py-24 bg-surface border-y border-border">
      <Container>
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-h2 mb-4">Не знаете, какую дверь выбрать? Мы поможем.</h2>
          <p className="text-secondary text-body">
            Ответьте на несколько вопросов — консультант поможет определить подходящий вариант и соберёт заявку.
          </p>
        </div>

        {/* Mockup AI Chat Interface */}
        <div className="max-w-2xl mx-auto bg-background border border-border rounded-xl p-6 md:p-8 shadow-sm">
          
          {/* Сообщение AI */}
          <div className="flex mb-6">
            <div className="bg-surface border border-border rounded-lg rounded-tl-none px-4 py-3 max-w-[80%]">
              <p className="text-sm text-primary">Куда устанавливаем дверь?</p>
            </div>
          </div>

          {/* Кнопки ответа */}
          <div className="flex flex-wrap gap-3 mb-8">
            <button className="btn-secondary text-sm py-2 px-4">В квартиру</button>
            <button className="btn-secondary text-sm py-2 px-4">В частный дом</button>
            <button className="btn-secondary text-sm py-2 px-4">В офис</button>
          </div>

          {/* Следующий вопрос ( визуально неактивный ) */}
          <div className="flex">
            <div className="bg-surface border border-border rounded-lg rounded-tl-none px-4 py-3 max-w-[80%] opacity-50">
              <p className="text-sm text-primary">Что для вас важнее?</p>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <button className="btn-primary">Подобрать дверь</button>
          </div>

        </div>
      </Container>
    </section>
  );
};
