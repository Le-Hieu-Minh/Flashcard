import { get } from '../Utils/request';

export const getLogin = async (email, password) => {
  const result = await get(`users?email=${email}&password=${password}`);
  return result;
}