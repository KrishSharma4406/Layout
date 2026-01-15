export interface Candidate {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface CreateCandidateDto {
  name: string;
  email: string;
  role: string;
}
