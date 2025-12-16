import { Member } from '../types';
import { mockMembers } from '../mocks/members';

const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

let membersData = [...mockMembers];

export const memberService = {
  getAll: async (): Promise<Member[]> => {
    await delay();
    return [...membersData];
  },

  getById: async (id: string): Promise<Member | undefined> => {
    await delay();
    return membersData.find(m => m.id === id);
  },

  create: async (member: Omit<Member, 'id'>): Promise<Member> => {
    await delay();
    const newMember: Member = {
      ...member,
      id: `${Date.now()}`,
    };
    membersData.push(newMember);
    return newMember;
  },

  update: async (id: string, updates: Partial<Member>): Promise<Member> => {
    await delay();
    const index = membersData.findIndex(m => m.id === id);
    if (index === -1) {
      throw new Error('Member not found');
    }
    membersData[index] = { ...membersData[index], ...updates };
    return membersData[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay();
    membersData = membersData.filter(m => m.id !== id);
  },

  search: async (query: string): Promise<Member[]> => {
    await delay();
    const lowerQuery = query.toLowerCase();
    return membersData.filter(m => 
      m.name.toLowerCase().includes(lowerQuery) ||
      m.email.toLowerCase().includes(lowerQuery)
    );
  },
};
