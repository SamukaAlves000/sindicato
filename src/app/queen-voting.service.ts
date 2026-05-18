import { Injectable, signal, computed } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Candidate {
  id: string;
  name: string;
  city: string;
  description: string;
  photo: string;
  votes: number;
}

@Injectable({
  providedIn: 'root'
})
export class QueenVotingService {
  private initialCandidates: Candidate[] = [
    {
      id: 'c1',
      name: 'Ana Laura Medeiros',
      city: 'Centro',
      description: 'Apaixonada pelo agronegócio e pelas tradições sertanejas.',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      votes: 145
    },
    {
      id: 'c2',
      name: 'Beatriz Silva',
      city: 'Vila Baiana',
      description: 'Cresceu na fazenda e representa a força da mulher do campo.',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      votes: 182
    },
    {
      id: 'c3',
      name: 'Camila Rodrigues',
      city: 'Setor Aeroporto',
      description: 'Leva ao rodeio a alegria e a cultura de Campos Belos.',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      votes: 121
    }
  ];

  private candidatesSubject = new BehaviorSubject<Candidate[]>(this.initialCandidates);
  candidates$ = this.candidatesSubject.asObservable();
  
  private totalVotesSubject = new BehaviorSubject<number>(448);
  totalVotes$ = this.totalVotesSubject.asObservable();

  constructor() {}

  async vote(candidateId: string) {
    const current = this.candidatesSubject.value;
    const index = current.findIndex(c => c.id === candidateId);
    if (index !== -1) {
      const updated = [...current];
      updated[index] = { ...updated[index], votes: updated[index].votes + 1 };
      updated.sort((a, b) => b.votes - a.votes);
      this.candidatesSubject.next(updated);
      this.totalVotesSubject.next(this.totalVotesSubject.value + 1);
    }
  }
}
