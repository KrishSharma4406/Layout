import { Candidate } from '@/types/candidate';

// In-memory storage for candidates (simulating a database)
let candidates: Candidate[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Frontend Developer',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'Backend Developer',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    role: 'Full Stack Developer',
  },
];

export const getCandidates = (): Candidate[] => {
  return candidates;
};

export const addCandidate = (candidate: Omit<Candidate, 'id'>): Candidate => {
  const newCandidate: Candidate = {
    ...candidate,
    id: Date.now().toString(),
  };
  candidates.push(newCandidate);
  return newCandidate;
};

export const deleteCandidate = (id: string): boolean => {
  const initialLength = candidates.length;
  candidates = candidates.filter((candidate) => candidate.id !== id);
  return candidates.length < initialLength;
};
