import { useEffect, useState } from 'react';
import { Container } from '../ui/Container';
import { DoorCard } from '../ui/DoorCard';
import { dataService } from '../../api/services/dataService';
import type { Door } from '../../types';

export const CatalogSection = () => {
  const [doors, setDoors] = useState<Door[]>([]);

  useEffect(() => {
    dataService.getDoors().then(setDoors);
  }, []);

  return (
    <section id="catalog" className="py-24">
      <Container>
        <div className="mb-12">
          <h2 className="text-h2 mb-4">Двери, которые можно подобрать под вашу задачу</h2>
          <p className="text-secondary text-body max-w-2xl">
            Пока мы готовим полный каталог, вот несколько примеров того, с чем мы работаем. Точный ассортимент и цены уточняйте у специалиста.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {doors.map(door => (
            <DoorCard key={door.id} door={door} />
          ))}
        </div>
      </Container>
    </section>
  );
};
