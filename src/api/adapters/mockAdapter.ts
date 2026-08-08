import type { Door, Review, LeadPayload } from '../../types';

// В будущем этот файл будет заменён на реальный HTTP-клиент, обращающийся к UABAP API
export const mockAdapter = {
  async getDoors(): Promise<Door[]> {
    return [
      { id: '1', name: '[Модель 1]', description: 'Премиальная дверь...', characteristics: ['[Хар-ка 1]', '[Хар-ка 2]'], basePrice: null, imageUrl: '' },
      { id: '2', name: '[Модель 2]', description: 'Уличная дверь...', characteristics: ['[Хар-ка 1]', '[Хар-ка 2]'], basePrice: null, imageUrl: '' },
    ];
  },

  async getReviews(): Promise<Review[]> {
    return []; // Пустой массив, так как реальных отзывов пока нет
  },

  async submitLead(payload: LeadPayload): Promise<{ success: boolean }> {
    console.log("Mock Lead Submitted:", payload);
    return { success: true };
  }
};
