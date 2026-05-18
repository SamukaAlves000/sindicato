import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="servicos" class="py-24 bg-white relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <span class="text-brand-moss font-semibold tracking-wider uppercase text-sm mb-2 block">O que oferecemos</span>
          <h2 class="text-4xl font-display font-bold text-gray-900 mb-4">Serviços ao Produtor</h2>
          <p class="text-gray-600 text-lg">Soluções completas para facilitar sua rotina no campo e impulsionar seus resultados.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          @for (service of services; track service.title) {
            <div class="group bg-brand-offwhite p-8 rounded-3xl hover:bg-brand-moss transition-colors duration-500 cursor-pointer shadow-sm">
              <div class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500">
                <span class="material-icons text-brand-moss text-2xl">{{ service.icon }}</span>
              </div>
              <h3 class="text-xl font-bold text-gray-900 group-hover:text-white mb-3 transition-colors">{{ service.title }}</h3>
              <p class="text-gray-600 group-hover:text-white/80 transition-colors line-clamp-3">{{ service.description }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `
})
export class ServicesComponent {
  services = [
    { title: 'Assessoria Rural', icon: 'support_agent', description: 'Orientação técnica e jurídica especializada para proteção do seu patrimônio e atividade.' },
    { title: 'Apoio ao Produtor', icon: 'agriculture', description: 'Suporte diário nas demandas relacionadas à produção, mercado e logística.' },
    { title: 'Emissão de Documentos', icon: 'description', description: 'Facilidade na emissão de Guias de Trânsito Animal (GTA), Notas Fiscais e ITR.' },
    { title: 'Cursos e Capacitações', icon: 'school', description: 'Treinamentos constantes em parceria com o SENAR para sua equipe.' },
    { title: 'Consultorias', icon: 'insights', description: 'Análise de solo, planejamento estratégico e viabilidade financeira de safras.' },
    { title: 'Atendimento ao Associado', icon: 'headset_mic', description: 'Canal direto e prioritário para resolução ágil de qualquer necessidade.' },
  ];
}

@Component({
  selector: 'app-training',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="treinamentos" class="py-24 bg-brand-moss relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div class="max-w-2xl">
            <span class="text-brand-light font-semibold tracking-wider uppercase text-sm mb-2 block">Capacitação</span>
            <h2 class="text-4xl font-display font-bold text-white mb-4">Cursos e Treinamentos</h2>
            <p class="text-white/80 text-lg">Em parceria com o SENAR, oferecemos o melhor para o desenvolvimento da sua equipe.</p>
          </div>
          <button class="px-6 py-3 bg-white/10 hover:bg-white text-white hover:text-brand-moss border border-white/20 rounded-full font-medium transition-all backdrop-blur">
            Ver Agenda Completa
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          @for (course of courses; track course.title) {
            <div class="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur hover:-translate-y-2 transition-transform duration-300">
               <div class="w-12 h-12 bg-brand-light/20 text-brand-light rounded-xl flex items-center justify-center mb-6">
                 <span class="material-icons text-xl">{{ course.icon }}</span>
               </div>
               <h3 class="font-bold text-white mb-2 text-lg">{{ course.title }}</h3>
               <p class="text-white/60 text-sm mb-6">{{ course.description }}</p>
               <div class="flex items-center text-brand-light text-sm font-semibold cursor-pointer hover:text-white transition-colors">
                 Inscreva-se <span class="material-icons text-sm ml-1">chevron_right</span>
               </div>
            </div>
          }
        </div>
      </div>
    </section>
  `
})
export class TrainingComponent {
  courses = [
    { title: 'Gestão Rural', icon: 'account_balance', description: 'Aprenda a administrar sua fazenda como uma empresa lucrativa e eficiente.' },
    { title: 'Pecuária de Corte', icon: 'pets', description: 'Manejo, nutrição e sanidade animal para potencializar sua arroba.' },
    { title: 'Agricultura de Precisão', icon: 'satellite', description: 'Uso de tecnologia e dados para maximizar a colheita e reduzir custos.' },
    { title: 'Operação de Máquinas', icon: 'agriculture', description: 'Capacitação prática em tratores, colheitadeiras e implementos agrícolas.' },
  ];
}
