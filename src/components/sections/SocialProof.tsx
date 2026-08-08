import { useEffect, useState } from 'react';
import { Container } from '../ui/Container';
import { dataService } from '../../api/services/dataService';
import type { Review } from '../../types';

export const SocialProof = () => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    dataService.getReviews().then(setReviews);
  }, []);

  return (
    <section className="py-24">
      <Container>
        <h2 className="text-h2 mb-12">Что говорят наши клиенты</h2>
        
        {reviews.length === 0 ? (
          <div className="bg-background border border-dashed border-border rounded-lg p-12 text-center">
            <p className="text-secondary text-lg">
              Раздел отзывов находится в разработке.
            </p>
            <p className="text-metal text-sm mt-2">
              Как только мы завершим первые установки по новому формату, реальные отзывы появятся здесь.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Здесь будет маппинг реальных отзывов */}
          </div>
        )}
      </Container>
    </section>
  );
};
