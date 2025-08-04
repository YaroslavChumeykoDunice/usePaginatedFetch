import { api } from "./api";

export const getTexts = async (limit: number, offset: number) => {
  const { data } = await api.get('/texts', {
    params: {
      limit,
      offset
    }
  })

  return data;
};