import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QueenVotingService } from './queen-voting.service';

@Component({
  selector: 'app-auctions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="leiloes" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div class="max-w-2xl">
            <span class="text-brand-moss font-bold tracking-widest uppercase text-sm mb-3 block">Negócios e Genética</span>
            <h2 class="text-4xl md:text-5xl font-display font-bold text-gray-900 leading-tight">Leilões Próximos</h2>
            <p class="text-gray-600 mt-4 text-lg">Acompanhe os principais eventos de comercialização de gado da região com animais de alta linhagem.</p>
          </div>
          <button class="flex items-center gap-2 text-brand-moss font-bold hover:gap-3 transition-all">
            Ver Todos Leilões <span class="material-icons">arrow_forward</span>
          </button>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          @for (a of auctions; track a.title) {
            <div class="group bg-brand-offwhite rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div class="relative h-64">
                <img [src]="a.image" [alt]="a.title" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div class="absolute top-4 left-4 bg-brand-light text-brand-moss px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                  {{ a.status }}
                </div>
                <div class="absolute bottom-6 left-6 text-white">
                  <div class="flex items-center gap-2 text-sm font-medium mb-1">
                    <span class="material-icons text-brand-light text-base">calendar_today</span>
                    {{ a.date }}
                  </div>
                  <h3 class="text-xl font-bold font-display leading-tight">{{ a.title }}</h3>
                </div>
              </div>
              <div class="p-8">
                <div class="space-y-4 mb-8">
                  <div class="flex items-center gap-3 text-gray-600">
                    <span class="material-icons text-brand-moss/60">location_on</span>
                    <span class="text-sm">{{ a.location }}</span>
                  </div>
                  <div class="flex items-center gap-3 text-gray-600">
                    <span class="material-icons text-brand-moss/60">schedule</span>
                    <span class="text-sm">Início às {{ a.time }}</span>
                  </div>
                  <div class="flex items-center gap-3 text-gray-600">
                    <span class="material-icons text-brand-moss/60">history_edu</span>
                    <span class="text-sm">{{ a.batches }} Lotes selecionados</span>
                  </div>
                </div>
                <button class="w-full bg-white border-2 border-brand-moss text-brand-moss py-4 rounded-2xl font-bold hover:bg-brand-moss hover:text-white transition-all transform group-hover:scale-[1.02] shadow-sm">
                  Ver Catálogo Completo
                </button>
              </div>
            </div>
          }
        </div>
        
        <div class="mt-16 bg-brand-moss rounded-[2rem] p-10 md:p-16 relative overflow-hidden">
          <div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div class="text-white text-center md:text-left">
              <h3 class="text-3xl font-display font-bold mb-4">Quer realizar seu leilão conosco?</h3>
              <p class="text-white/80 text-lg max-w-xl">Oferecemos infraestrutura completa, recinto climatizado e suporte logístico para o sucesso do seu evento.</p>
            </div>
            <button class="bg-brand-light text-brand-moss px-10 py-5 rounded-2xl font-bold hover:bg-white transition-all shadow-xl whitespace-nowrap">
              Solicitar Orçamento
            </button>
          </div>
          <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        </div>
      </div>
    </section>
  `
})
export class AuctionsComponent {
  auctions = [
    {
      title: '15º Leilão Boi com Bula',
      date: '22 de Junho, 2026',
      time: '14:00',
      location: 'Recinto de Leilões - Parque de Exposições',
      batches: '120',
      status: 'Confirmado',
      image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Especial Elite Nelore',
      date: '15 de Julho, 2026',
      time: '20:00',
      location: 'Tatersal de Elite',
      batches: '45',
      status: 'Inscrições Abertas',
      image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Leilão Gado de Corte',
      date: '02 de Agosto, 2026',
      time: '13:00',
      location: 'Parque de Exposições',
      batches: '250',
      status: 'Agendado',
      image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?q=80&w=800&auto=format&fit=crop'
    }
  ];
}

@Component({
  selector: 'app-expoagro',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="expoagro" class="py-24 bg-[#0a0a0a] relative overflow-hidden text-center">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-light/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="inline-block px-4 py-1.5 rounded-full border border-brand-light/30 bg-brand-light/10 text-brand-light mb-8 animate-pulse text-sm font-bold tracking-widest uppercase">
          Mega Evento
        </div>
        
        <h2 class="text-6xl md:text-8xl font-display font-black text-white mb-4 tracking-tighter uppercase drop-shadow-[0_0_30px_rgba(76,201,108,0.3)]">
          ExpoAgro <span class="text-brand-light">2026</span>
        </h2>
        <p class="text-2xl text-white/80 font-light mb-12">01 a 05 de Julho &bull; O Maior Rodeio da Região</p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-20">
          
          <div class="group relative rounded-3xl overflow-hidden aspect-[3/4] border-2 border-brand-light/50 hover:border-brand-light transition-colors">
            <img src="https://fortal.com.br/wp-content/uploads/2024/11/Hugo-e-Guilherme.jpg" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Hugo & Guilherme">
            <div class="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
            <div class="absolute bottom-0 w-full p-6 text-left">
              <span class="bg-brand-light text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block shadow-[0_0_15px_rgba(76,201,108,0.5)]">Atração Confirmada</span>
              <h3 class="text-2xl font-display font-bold text-white">Hugo & Guilherme</h3>
              <p class="text-white/70 text-sm mt-1">Sexta, 03 de Julho</p>
            </div>
          </div>

          @for (i of [1,2,3]; track i) {
            <div class="group relative rounded-3xl overflow-hidden aspect-[3/4] border border-white/10 bg-white/5 flex flex-col items-center justify-center backdrop-blur-sm cursor-help hover:bg-white/10 transition-colors">
              <span class="material-icons text-brand-light/50 text-5xl mb-4 group-hover:scale-110 transition-transform">lock</span>
              <h3 class="text-xl font-display font-bold text-white/50 group-hover:text-white transition-colors">Em breve</h3>
              <p class="text-white/30 text-xs mt-2 uppercase tracking-widest text-center px-4">Divulgação oficial<br>em breve</p>
            </div>
          }
        </div>
      </div>
    </section>
  `
})
export class ExpoagroComponent {}

@Component({
  selector: 'app-queen',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="rainha" class="py-24 bg-[#111] relative border-t border-brand-moss/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center mb-16">
           <span class="text-brand-light font-semibold tracking-widest uppercase text-xs mb-3 block">Concurso Oficial</span>
           <h2 class="text-4xl md:text-5xl font-display font-bold text-white mb-4">Rainha do Rodeio</h2>
           <p class="text-white/60">Vote na sua candidata favorita para representar o agronegócio de Campos Belos.</p>
           
           <div class="mt-8 inline-block px-8 py-3 bg-white/5 border border-white/10 rounded-2xl backdrop-blur">
             <div class="text-sm text-white/50 uppercase tracking-widest mb-1">Total de Votos (Simulados)</div>
             <div class="text-4xl font-display font-bold text-brand-light">{{ totalVotes$ | async }}</div>
           </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
           @for (cand of (candidates$ | async); track cand.id; let i = $index) {
             <div class="bg-white p-4 rounded-3xl shadow-2xl relative group transform transition-all duration-300 hover:-translate-y-2">
                <div class="absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-lg z-20"
                     [ngClass]="getRankingClass(i)">
                   {{ i + 1 }}º
                </div>
                
                <div class="relative rounded-2xl overflow-hidden mb-4 aspect-[4/5]">
                  <img [src]="cand.photo" [alt]="cand.name" class="w-full h-full object-cover">
                  <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div class="absolute bottom-0 w-full p-4">
                    <p class="text-brand-light font-bold text-sm uppercase tracking-wider">{{ cand.city }}</p>
                  </div>
                </div>
                
                <div class="px-2 pb-2 text-center">
                  <h3 class="text-xl font-display font-bold text-gray-900 mb-2 truncate">{{ cand.name }}</h3>
                  <p class="text-gray-500 text-sm mb-6 line-clamp-2 h-10">{{ cand.description }}</p>
                  
                  <button (click)="vote(cand.id)" class="w-full py-3 bg-brand-moss text-white rounded-xl font-bold hover:bg-brand-light transition-colors flex items-center justify-center gap-2">
                    <span class="material-icons text-sm">how_to_vote</span> Votar ({{ cand.votes }})
                  </button>
                </div>
             </div>
           }
        </div>
      </div>
    </section>
  `
})
export class QueenComponent {
  private queenService = inject(QueenVotingService);
  candidates$ = this.queenService.candidates$;
  totalVotes$ = this.queenService.totalVotes$;

  getRankingClass(index: number) {
    if (index === 0) return 'bg-yellow-400 text-yellow-900 ring-4 ring-yellow-400/30';
    if (index === 1) return 'bg-gray-300 text-gray-800 ring-4 ring-gray-300/30';
    if (index === 2) return 'bg-amber-600 text-amber-100 ring-4 ring-amber-600/30';
    return 'bg-brand-moss text-white ring-4 ring-brand-moss/30';
  }

  vote(id: string) {
    this.queenService.vote(id);
  }
}
