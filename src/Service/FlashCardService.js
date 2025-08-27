import { get } from "../Utils/request";


export const getDeckss = async (id) => {
  const result = await get(`decks/${id}`);
  return result;
}

export const getListFlashCard = async () => {
  const result = await get(`flashcards`);
  return result;
}
