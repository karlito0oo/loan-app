import { Contribution } from '../types';
import { mockContributions } from '../mocks/contributions';

const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

let contributionsData = [...mockContributions];

export const contributionService = {
  getAll: async (): Promise<Contribution[]> => {
    await delay();
    return [...contributionsData];
  },

  getByMemberId: async (memberId: string): Promise<Contribution[]> => {
    await delay();
    return contributionsData.filter(c => c.memberId === memberId);
  },

  getByMonth: async (month: string, year: number): Promise<Contribution[]> => {
    await delay();
    return contributionsData.filter(c => c.month === month && c.year === year);
  },

  updateStatus: async (
    id: string,
    status: 'paid' | 'unpaid' | 'partial',
    paidAmount?: number,
    paidDate?: string
  ): Promise<Contribution> => {
    await delay();
    const index = contributionsData.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Contribution not found');
    }

    contributionsData[index] = {
      ...contributionsData[index],
      status,
      paidAmount,
      paidDate,
    };

    return contributionsData[index];
  },

  create: async (contribution: Omit<Contribution, 'id'>): Promise<Contribution> => {
    await delay();
    const newContribution: Contribution = {
      ...contribution,
      id: `c${Date.now()}`,
    };
    contributionsData.push(newContribution);
    return newContribution;
  },
};
