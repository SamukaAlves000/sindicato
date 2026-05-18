import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-join',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section id="associese" class="py-24 bg-white relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-brand-moss rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div class="lg:w-1/2 p-12 lg:p-16 flex flex-col justify-center text-white relative">
             <div class="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1595188610996-03f47c0b58e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover mix-blend-overlay"></div>
             <div class="relative z-10">
               <h2 class="text-4xl font-display font-bold mb-6 tracking-tight leading-tight">Junte-se à nossa força</h2>
               <p class="text-white/80 mb-10 text-lg leading-relaxed">Seja um associado e garanta vantagens exclusivas para sua propriedade rural.</p>
               <ul class="space-y-6">
                 <li class="flex items-start gap-4">
                   <div class="w-10 h-10 bg-brand-light/20 rounded-full flex items-center justify-center shrink-0">
                     <span class="material-icons text-brand-light">handshake</span>
                   </div>
                   <div>
                     <h4 class="font-bold text-lg text-white">Descontos Exclusivos</h4>
                     <p class="text-white/60 text-sm">Em lojas agropecuárias e laboratórios parceiros em Campos Belos.</p>
                   </div>
                 </li>
                 <li class="flex items-start gap-4">
                   <div class="w-10 h-10 bg-brand-light/20 rounded-full flex items-center justify-center shrink-0">
                     <span class="material-icons text-brand-light">school</span>
                   </div>
                   <div>
                     <h4 class="font-bold text-lg text-white">Prioridade em Cursos</h4>
                     <p class="text-white/60 text-sm">Acesso antecipado aos treinamentos técnicos e workshops.</p>
                   </div>
                 </li>
               </ul>
             </div>
          </div>
          <div class="lg:w-1/2 bg-brand-offwhite p-12 lg:p-16">
            <h3 class="text-2xl font-bold border-b pb-4 border-gray-200 mb-8 text-gray-900">Solicitação de Filiação</h3>
            <form [formGroup]="form" (ngSubmit)="onSubmit()" class="flex flex-col gap-5">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                 <div>
                   <label class="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                   <input type="text" formControlName="nome" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-moss outline-none transition-all">
                 </div>
                 <div>
                   <label class="block text-sm font-medium text-gray-700 mb-1">CPF / CNPJ</label>
                   <input type="text" formControlName="documento" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-moss outline-none transition-all">
                 </div>
              </div>
              <button type="submit" [disabled]="form.invalid" class="w-full bg-brand-moss text-white font-bold py-4 rounded-xl shadow-lg hover:bg-brand-moss/90 transition-all disabled:opacity-50">
                Enviar Solicitação
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `
})
export class JoinComponent {
  form;
  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      documento: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      whatsapp: ['', Validators.required],
    });
  }
  onSubmit() {
    if(this.form.valid) {
      alert('Solicitação enviada!');
      this.form.reset();
    }
  }
}

@Component({
  selector: 'app-others',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- News Section -->
    <section id="noticias" class="py-24 bg-brand-offwhite">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span class="text-brand-moss font-bold tracking-widest uppercase text-sm mb-3 block">Informativo Sindicato</span>
            <h2 class="text-4xl font-display font-bold text-gray-900">Notícias e Comunicados</h2>
          </div>
          <button class="text-brand-moss font-bold flex items-center gap-2 hover:gap-3 transition-all">
            Ver Central de Notícias <span class="material-icons">chevron_right</span>
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          @for (news of newsList; track news.title) {
            <div class="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100 flex flex-col h-full">
              <div class="relative aspect-[16/10] overflow-hidden">
                <img [src]="news.image" [alt]="news.title" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                <div class="absolute top-4 left-4 bg-brand-light text-brand-moss font-bold text-[10px] px-3 py-1 rounded-full uppercase tracking-tighter">{{ news.category }}</div>
              </div>
              <div class="p-8 flex flex-col flex-grow">
                <div class="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-3">
                  <span class="material-icons text-xs">calendar_today</span>
                  {{ news.date }}
                </div>
                <h3 class="font-bold text-gray-900 mb-4 text-xl group-hover:text-brand-moss transition-colors leading-tight">{{ news.title }}</h3>
                <div class="mt-auto pt-4 flex items-center gap-2 text-brand-moss font-bold text-sm">
                  Leia mais <span class="material-icons text-xs">arrow_forward</span>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Map & Contact Section -->
    <section id="contato" class="bg-white py-24 relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span class="text-brand-moss font-bold tracking-widest uppercase text-xs mb-4 block">Fale Conosco</span>
            <h2 class="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-8 leading-tight">Estamos à sua <span class="text-brand-moss">disposição</span></h2>
            
            <div class="space-y-8">
              <div class="flex items-start gap-6">
                <div class="w-14 h-14 bg-brand-offwhite rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                  <span class="material-icons text-brand-moss">location_on</span>
                </div>
                <div>
                  <h4 class="font-bold text-gray-900 text-lg mb-1">Localização</h4>
                  <p class="text-gray-600 leading-relaxed">GO 110 KM 01, S/N, Zona Rural,<br>Campos Belos - GO, CEP: 73840-000</p>
                </div>
              </div>

              <div class="flex items-start gap-6">
                <div class="w-14 h-14 bg-brand-offwhite rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                  <span class="material-icons text-brand-moss">alternate_email</span>
                </div>
                <div>
                  <h4 class="font-bold text-gray-900 text-lg mb-1">E-mail Administrativo</h4>
                  <p class="text-gray-600 leading-relaxed">srcamposbelos&#64;gmail.com</p>
                </div>
              </div>

              <div class="flex items-start gap-6">
                <div class="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-green-100">
                  <span class="material-icons text-green-600">whatsapp</span>
                </div>
                <div>
                  <h4 class="font-bold text-gray-900 text-lg mb-1">WhatsApp Sindicato</h4>
                  <p class="text-gray-600 leading-relaxed">(62) 3451-0000</p>
                </div>
              </div>
            </div>

            <div class="mt-12 flex items-center gap-4">
              @for (social of ['facebook', 'instagram', 'youtube']; track social) {
                <a href="#" class="w-12 h-12 bg-brand-moss text-white rounded-xl flex items-center justify-center hover:bg-brand-light hover:text-brand-moss transition-all shadow-md">
                  <span class="material-icons">{{ social === 'facebook' ? 'facebook' : social === 'instagram' ? 'photo_camera' : 'smart_display' }}</span>
                </a>
              }
            </div>
          </div>

          <div class="relative group">
            <div class="absolute -inset-4 bg-brand-moss/5 rounded-[3rem] blur-2xl group-hover:bg-brand-moss/10 transition-colors"></div>
            <div class="relative bg-gray-200 rounded-[2.5rem] aspect-square overflow-hidden shadow-2xl border-8 border-white">
              <!-- Placeholder for Map -->
              <div class="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-46.7725,-13.0367,13,0/600x600?access_token=none')] bg-cover bg-center grayscale contrast-125 opacity-50"></div>
              <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div class="flex flex-col items-center">
                    <span class="material-icons text-brand-moss text-6xl animate-bounce">location_on</span>
                    <div class="bg-white px-4 py-2 rounded-full shadow-xl text-xs font-bold text-brand-moss uppercase mt-2 tracking-widest border border-brand-moss/10">Sede Sindicato</div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <footer class="bg-brand-moss text-white py-12 relative border-t border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-8">
          <div class="flex items-center gap-3">
             <span class="material-icons text-3xl text-brand-light">agriculture</span>
             <div class="flex flex-col">
               <span class="font-display font-bold text-lg leading-tight">Sindicato Rural</span>
               <span class="text-white/50 text-[10px] tracking-widest uppercase">Campos Belos - GO</span>
             </div>
          </div>

          <nav class="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <a href="#home" class="text-sm text-white/60 hover:text-white transition-colors">Home</a>
            <a href="#sobre" class="text-sm text-white/60 hover:text-white transition-colors">Sindicato</a>
            <a href="#expoagro" class="text-sm text-white/60 hover:text-white transition-colors">ExpoAgro</a>
            <a href="#leiloes" class="text-sm text-white/60 hover:text-white transition-colors">Leilões</a>
            <a href="#servicos" class="text-sm text-white/60 hover:text-white transition-colors">Serviços</a>
            <a href="#contato" class="text-sm text-white/60 hover:text-white transition-colors">Contato</a>
          </nav>

          <p class="text-white/30 text-[10px] uppercase tracking-widest text-center md:text-right">
            © 2026 Sindicato Rural de Campos Belos. <br class="md:hidden"> Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  `
})
export class OthersComponent {
  newsList = [
    { title: 'Novos cursos do SENAR chegam em Junho', category: 'Treinamentos', date: '20 Mai 2026', image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800&auto=format&fit=crop' },
    { title: 'Expectativa para a ExpoAgro 2026', category: 'Eventos', date: '15 Mai 2026', image: 'https://images.unsplash.com/photo-1542385151-efd9000785a0?q=80&w=800&auto=format&fit=crop' },
    { title: 'Colheita de milho surpreende na região', category: 'Mercado', date: '10 Mai 2026', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  ];
}
