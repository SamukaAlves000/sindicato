import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavbarComponent, HeroComponent, AboutComponent, PartnersComponent } from './components';
import { ServicesComponent, TrainingComponent } from './features';
import { ExpoagroComponent, QueenComponent, AuctionsComponent } from './events';
import { JoinComponent, OthersComponent } from './footer';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  standalone: true,
  imports: [
     NavbarComponent,
     HeroComponent,
     AboutComponent,
     ExpoagroComponent,
     QueenComponent,
     AuctionsComponent,
     ServicesComponent,
     TrainingComponent,
     PartnersComponent,
     JoinComponent,
     OthersComponent
  ],
  template: `
    <app-navbar></app-navbar>
    <main>
      <app-hero id="home"></app-hero>
      <app-about id="sobre"></app-about>
      <app-expoagro id="expoagro"></app-expoagro>
      <app-queen id="rainha"></app-queen>
      <app-auctions id="leiloes"></app-auctions>
      <app-services id="servicos"></app-services>
      <app-training id="treinamentos"></app-training>
      <app-partners id="parceiros"></app-partners>
      <app-join id="associese"></app-join>
      <app-others id="noticias"></app-others>
    </main>
  `
})
export class App {}
