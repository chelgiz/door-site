import { Container } from '../ui/Container';

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <Container>
        <div className="flex items-center justify-between h-20">
          {/* Логотип */}
          <div className="font-extrabold text-xl tracking-tight text-primary">LOGO</div>
          
          {/* Десктоп навигация */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#catalog" className="text-secondary hover:text-primary transition-colors text-sm font-medium">Двери</a>
            <a href="#how" className="text-secondary hover:text-primary transition-colors text-sm font-medium">Установка</a>
            <a href="#how" className="text-secondary hover:text-primary transition-colors text-sm font-medium">Как работаем</a>
            <a href="#works" className="text-secondary hover:text-primary transition-colors text-sm font-medium">Наши работы</a>
            <a href="#faq" className="text-secondary hover:text-primary transition-colors text-sm font-medium">FAQ</a>
          </nav>

          {/* Десктоп CTA */}
          <button className="hidden md:block btn-primary text-sm py-2.5 px-5">
            Рассчитать стоимость
          </button>

          {/* Мобильный бургер (плейсхолдер) */}
          <div className="md:hidden">
             <button className="text-primary p-2" aria-label="Меню">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
             </button>
          </div>
        </div>
      </Container>
    </header>
  );
};
