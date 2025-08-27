import { get, post } from "../Utils/request";

export const postReviewSession = async (option) => {
  const result = await post(`reviewSessions`, option);
  return result;
}
export const getReviewSessionsByUserId = async (id) => {
  const result = await get(`reviewSessions?userId=${id}`);
  return result;
}