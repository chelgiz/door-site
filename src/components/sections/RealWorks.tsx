import { Container } from '../ui/Container';

export const RealWorks = () => {
  return (
    <section id="works" className="py-24">
      <Container>
        <h2 className="text-h2 mb-12">Как выглядят наши работы</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Большое фото */}
          <div className="lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto rounded-lg overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1770&auto=format&fit=crop" alt="Современный интерьер" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          
          {/* Малые фото */}
          <div className="aspect-square rounded-lg overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1887&auto=format&fit=crop" alt="Деталь двери" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="aspect-square rounded-lg overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1887&auto=format&fit=crop" alt="Фурнитура" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="aspect-[4/3] rounded-lg overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1887&auto=format&fit=crop" alt="Входная группа" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="aspect-[4/3] rounded-lg overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=80&w=1887&auto=format&fit=crop" alt="Замок" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="aspect-[4/3] rounded-lg overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=1887&auto=format&fit=crop" alt="Архитектура" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
        </div>
      </Container>
    </section>
  );
};
