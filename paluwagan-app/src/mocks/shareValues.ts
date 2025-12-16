import { ShareValue } from '../types';

export const mockShareValues: ShareValue[] = [
  {
    id: 'sv1',
    value: 1000,
    effectiveDate: '2024-01-01',
    updatedBy: 'Admin User',
  },
];

export const getCurrentShareValue = (): number => {
  return mockShareValues[0].value;
};
