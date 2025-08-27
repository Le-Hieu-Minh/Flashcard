import { get } from "../Utils/request";


export const getSession = async (id) => {
  const result = await get(`reviewSessions?userId=${id}`);
  return result;
}


