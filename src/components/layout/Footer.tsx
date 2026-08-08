import { Container } from '../ui/Container';
import { siteConfig } from '../../config/siteConfig';

export const Footer = () => {
  return (
    <footer className="bg-dark text-background mt-24">
      <Container>
        <div className="py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* О компании */}
          <div>
            <div className="font-bold text-xl mb-4 text-white">{siteConfig.companyName}</div>
            <p className="text-metal text-sm">{siteConfig.legalInfo}</p>
          </div>
          
          {/* Контакты */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Контакты</h4>
            <p className="text-sm mb-2 text-metal">{siteConfig.phone}</p>
            <p className="text-sm mb-2 text-metal">{siteConfig.workingHours}</p>
            <p className="text-sm text-metal">{siteConfig.city}</p>
          </div>

          {/* Документы */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Документы</h4>
            <a href="#" className="block text-sm text-metal hover:text-white mb-2 transition-colors">Политика конфиденциальности</a>
            <a href="#" className="block text-sm text-metal hover:text-white mb-2 transition-colors">Согласие на обработку данных</a>
          </div>
        </div>
        
        <div className="border-t border-metal/20 py-6 text-center text-xs text-metal">
          © {new Date().getFullYear()} {siteConfig.companyName}. Все права защищены.
        </div>
      </Container>
    </footer>
  );
};
