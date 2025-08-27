import { get } from '../Utils/request';

export const getDecks = async () => {
  const result = await get(`decks`);
  return result;
}