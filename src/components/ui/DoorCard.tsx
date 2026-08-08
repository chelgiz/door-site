import type { Door } from '../../types';

export const DoorCard = ({ door }: { door: Door }) => {
  return (
    <div className="bg-surface border border-border rounded-lg overflow-hidden flex flex-col group">
      {/* Изображение */}
      <div className="aspect-[4/5] bg-background flex items-center justify-center text-metal text-sm">
        {door.imageUrl ? (
          <img src={door.imageUrl} alt={door.name} className="w-full h-full object-cover" />
        ) : (
          '[Фото двери]'
        )}
      </div>
      
      {/* Контент */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold mb-2">{door.name}</h3>
        <p className="text-secondary text-sm mb-4 flex-grow">{door.description}</p>
        
        <ul className="space-y-2 mb-6 text-sm text-metal border-t border-border pt-4">
          {door.characteristics.map((c, idx) => (
            <li key={idx} className="flex items-center">
              <span className="w-1.5 h-1.5 bg-metal rounded-full mr-3"></span>
              {c}
            </li>
          ))}
        </ul>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-primary">
            {door.basePrice ? `${door.basePrice} ₽` : 'Цена по запросу'}
          </span>
          <button className="btn-secondary text-xs py-2 px-4">Рассчитать с установкой</button>
        </div>
      </div>
    </div>
  );
};
