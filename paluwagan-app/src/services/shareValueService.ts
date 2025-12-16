import { ShareValue } from '../types';
import { mockShareValues, getCurrentShareValue } from '../mocks/shareValues';

const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

let shareValuesData = [...mockShareValues];

export const shareValueService = {
  getCurrent: async (): Promise<ShareValue> => {
    await delay();
    return shareValuesData[0];
  },

  getCurrentValue: async (): Promise<number> => {
    await delay();
    return getCurrentShareValue();
  },

  update: async (value: number, updatedBy: string): Promise<ShareValue> => {
    await delay();
    const newShareValue: ShareValue = {
      id: `sv${Date.now()}`,
      value,
      effectiveDate: new Date().toISOString().split('T')[0],
      updatedBy,
    };
    shareValuesData.unshift(newShareValue);
    return newShareValue;
  },

  getHistory: async (): Promise<ShareValue[]> => {
    await delay();
    return [...shareValuesData];
  },
};
