import { create } from "zustand";
import { getTexts } from "../api/getTexts";

export interface Text {
  content: string,
  id: number,
}

interface TextsState {
  texts: Text[];
  getTexts: (limit: number, offset: number) => Promise<{ prevData: Text[], newData: Text[], setData: (data: Text[]) => void }>;
}

const useTexts = create<TextsState>((set, get) => ({
  texts: [],
  getTexts: async (limit: number, offset: number) => {
    let texts = [];
    try {
      texts = await getTexts(limit, offset);
    } catch (error) {
      console.error(error);
    }
    return {
      prevData: get().texts,
      newData: texts,
      setData: (data: Text[]) => set({ texts: data })
    };
  }

}));

export default useTexts;
