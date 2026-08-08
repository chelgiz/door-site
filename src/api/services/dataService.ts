import { mockAdapter } from '../adapters/mockAdapter';
import type { Door, Review, LeadPayload } from '../../types';

// Этот слой гарантирует, что при переключении на UABAP API изменится только импорт адаптера здесь.
const adapter = mockAdapter;

export const dataService = {
  getDoors: (): Promise<Door[]> => adapter.getDoors(),
  getReviews: (): Promise<Review[]> => adapter.getReviews(),
  submitLead: (payload: LeadPayload) => adapter.submitLead(payload),
};
