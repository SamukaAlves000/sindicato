import { Component, HostListener, Inject, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav [class]="'fixed w-full z-50 transition-all duration-300 ' + (isScrolled() ? 'bg-brand-moss/95 backdrop-blur shadow-md py-3' : 'bg-transparent py-5')">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div class="flex items-center gap-3 cursor-pointer" (click)="scrollTo('home')">
          <span class="material-icons text-3xl font-bold text-white">agriculture</span>
          <div class="flex flex-col">
            <span class="text-white font-display font-bold text-xl leading-tight">Sindicato Rural</span>
            <span class="text-white/80 text-xs tracking-wider uppercase">Campos Belos - GO</span>
          </div>
        </div>
        
        <!-- Desktop Menu -->
        <div class="hidden lg:flex items-center space-x-7">
          <a href="#home" class="text-white/90 hover:text-brand-light text-sm font-medium transition-colors">Home</a>
          <a href="#expoagro" class="text-brand-light hover:text-white text-sm font-bold transition-colors">ExpoAgro 2026</a>
          <a href="#leiloes" class="text-white/90 hover:text-brand-light text-sm font-medium transition-colors">Leilões</a>
          <a href="#servicos" class="text-white/90 hover:text-brand-light text-sm font-medium transition-colors">Serviços</a>
          
          <!-- Sindicato Dropdown -->
          <div class="relative group">
            <button class="text-white/90 hover:text-brand-light text-sm font-medium transition-colors flex items-center gap-1">
              Sindicato <span class="material-icons text-xs">expand_more</span>
            </button>
            <div class="absolute top-full right-0 w-48 bg-white rounded-xl shadow-xl py-2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-gray-100">
              <a href="#sobre" class="block px-5 py-2.5 text-gray-700 hover:bg-brand-offwhite hover:text-brand-moss text-sm transition-colors">Quem Somos</a>
              <a href="#treinamentos" class="block px-5 py-2.5 text-gray-700 hover:bg-brand-offwhite hover:text-brand-moss text-sm transition-colors">Treinamentos</a>
              <a href="#parceiros" class="block px-5 py-2.5 text-gray-700 hover:bg-brand-offwhite hover:text-brand-moss text-sm transition-colors">Parceiros</a>
              <div class="border-t border-gray-100 my-1"></div>
              <a href="#noticias" class="block px-5 py-2.5 text-gray-700 hover:bg-brand-offwhite hover:text-brand-moss text-sm transition-colors">Notícias</a>
              <a href="#contato" class="block px-5 py-2.5 text-gray-700 hover:bg-brand-offwhite hover:text-brand-moss text-sm transition-colors">Contato</a>
            </div>
          </div>

          <a href="#associese" class="bg-brand-light text-brand-moss px-6 py-2.5 rounded-full font-bold hover:bg-white transition-all duration-300 shadow-sm flex items-center gap-2">
            <span class="material-icons text-sm">handshake</span> Associe-se
          </a>
        </div>

        <!-- Mobile Menu Toggle -->
        <button class="lg:hidden text-white" (click)="isMenuOpen = !isMenuOpen">
          <span class="material-icons text-3xl">{{ isMenuOpen ? 'close' : 'menu' }}</span>
        </button>
      </div>

      <!-- Mobile Menu -->
      @if (isMenuOpen) {
        <div class="lg:hidden absolute top-full left-0 w-full bg-brand-moss p-6 flex flex-col gap-5 shadow-2xl border-t border-white/10 animate-in slide-in-from-top duration-300">
          <a href="#home" (click)="isMenuOpen = false" class="text-white text-lg font-medium border-b border-white/5 pb-2">Home</a>
          <a href="#expoagro" (click)="isMenuOpen = false" class="text-brand-light font-bold text-lg border-b border-white/5 pb-2">ExpoAgro 2026</a>
          <a href="#leiloes" (click)="isMenuOpen = false" class="text-white text-lg border-b border-white/5 pb-2">Leilões</a>
          <a href="#servicos" (click)="isMenuOpen = false" class="text-white text-lg border-b border-white/5 pb-2">Serviços</a>
          <div class="flex flex-col gap-3 pl-4">
            <p class="text-white/40 text-xs font-bold tracking-widest uppercase">Sindicato</p>
            <a href="#sobre" (click)="isMenuOpen = false" class="text-white/80">Quem Somos</a>
            <a href="#treinamentos" (click)="isMenuOpen = false" class="text-white/80">Treinamentos</a>
            <a href="#noticias" (click)="isMenuOpen = false" class="text-white/80">Notícias</a>
            <a href="#contato" (click)="isMenuOpen = false" class="text-white/80">Contato</a>
          </div>
          <a href="#associese" (click)="isMenuOpen = false" class="bg-brand-light text-brand-moss w-full text-center py-4 rounded-xl font-bold shadow-lg">Associe-se</a>
        </div>
      }
    </nav>
  `
})
export class NavbarComponent {
  isScrolled = signal(false);
  isMenuOpen = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  @HostListener('window:scroll')
  onScroll() {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled.set(window.scrollY > 50);
    }
  }

  scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    this.isMenuOpen = false;
  }
}

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="parceiros" class="py-20 bg-brand-offwhite">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-brand-moss font-semibold tracking-wider uppercase text-sm mb-2 block">Rede de Colaboração</span>
          <h2 class="text-4xl font-display font-bold text-gray-900">Nossos Parceiros</h2>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          @for (p of partners; track p.name) {
            <div class="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center justify-center border border-gray-100">
              <img [src]="p.logo" [alt]="p.name" class="max-h-12 w-auto object-contain transition-transform group-hover:scale-110">
            </div>
          }
        </div>
      </div>
    </section>
  `
})
export class PartnersComponent {
  partners = [
    { name: 'SENAR', logo: 'https://www.senar-rio.com.br/wp-content/uploads/2024/06/SENAR.png' },
    { name: 'FAEG', logo: 'https://fundepecgo.org.br/wp-content/uploads/2020/12/faeg2.jpg' },
    { name: 'Sebrae', logo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPMAAADQCAMAAADlEKeVAAAAk1BMVEX///8UUbIAQq8AS7APT7HDz+kAR7AARrEASK/p7/jY4fG4x+X2+f1xjssfWrlsi8ykt+AlYLzm7fcAQa86asAPVbjf5vPy9fp7mNIAT7WsvN9ggscASrTJ1OqEndJihcpOd8QAM6wAOayOp9lXe8TG0umartlCbb6KotXS2+8xY7yqud0APK1HcsE/ar2yweEAMKun5En2AAAHqUlEQVR4nO2bDVfiOhCGoQltwQLSWqCCiKIIinD//6+7TTJJ0w93bw+WyvV93LMH2iaZSSaTmaR0OgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABNfzysyfimbZnPpRexmkS9tmU+l63frYnXb1vmc3nhNVXmk7ZFPptR3WHmi7ZFPpdwWVdnf9u2zOfS8+rq7F29C9vUdmHO1buwtV93qRq1LfLZjGuzaVtkAADQhP26zNoW+Vx6T05Nnq4+kayfVEVh2zKfy4LV1TlpW+SzieuqzF/aFvlc+lFdnf2rj8JekVT9F51/oQvjbYt8NkvHq0e0blvksxnU5ur3CwAAP5xg1p+Gs8C+UpUSpg8EBf8UZoVmhfwxCCoa0uSuXj793O/Wo6VI+ZK7oYmYVs8VKeGp07kpJpLx4wMViSPrsud4y3h9W2hqncSKpa30bUVy+tzkIcD9u+MzOn7izJnsSbqKEymREq5KEQmLhrJEKQ7nXe6954br5OhbzsC6PK6Icrx9Yxr3j05eOX5QjSUV8VT8RV+4c1Gi8nDDt8+pgqxS92Rdf6/q34qJ8T0MXNUcZ0z3tTpBHDhlMVgqf0CJJJc79frOQQTUOg7n8p/GsWLtYRaps1V2ue+VdeZ3TancT1Rr7mS+mcfUciTM7t4lke0ptjF9wRbi3YEXfVQnR43OZ/koJXG0elZOtY+oS8T/60wKbSCe3dawKZ0pXXClvwgmShzvNf0yVHfiqeVJhYtWfcHJBfXpTNb9MBZAyvT1qFs633HZW6qVOJOCHvUHdltNue29k7MzatsTfvjIi6OhUH1hLE8X6WUWsKNb5JgyZ7WV3RWHymFaNq8MhL83pGUe8sHaRa4OcpF5SqWZLfMKGORYdZm2vA3VkI7KSc0GT29xUnck2heF8lHvg+whG/9gpOocN6hpxptlzEKqqaJj9kK84h7tTHle956+K3PwRRfMSX09fo/yO3vUReU8EoOpplC2XzRVBuIX1/JmmGivU9q7oe3c0osvD17OYGl2y7FUHcgnNK4zVXekl9kbWdLpmQdNZ5CBOM0tyDZmXfTix4+pfWdBCoT90CC8iuoLngxScxg8zKUeLBFDSxZg3htR7tHTkyOQqwL/zOo201cZCE+mYb6tZhhm8Q9zo3h4o+ceTbHcUvW0N/LSsuKlxbl/GMpS2h8OH3q93mkzElWzZ2PAc9lZchkkHV2t19Gus/FzjzAfDKR6D6d0o1uCCdVGheiBv9yS+d/S2sTEbpDrp3GnGy2Mzx5E2eTeWstDxxhIDr/BTcN94ueVYJGMCW/ckhjSLMNlUefPDc2Jx2LMPLajS+XulXugcEes6VKGcv82+zJZsBulGYbdnjQ/nUjwDH+X9YUMPLmalr4jg23tDzPi+NO4xlupl6/igJ6qRK932kCsthpftvbbdeIxI7EUhRYxtnQNz2KK7dRUjB9TFkcdMgqlQ7IM1R30+aDNl24qdzFQ5fibukkGwrOm3MMFlq3Z6+6orVaEWDMVNrC5vQsgHvxU0QP55gHlG1HfWABbrFar+aee22NbLbZTAcAD9UCsnBhFJAu7rcZyqjxTcp9CZxoJt+g9A/WICSfILMVzO/XRUbObvlGI+kqJNaPdBLIoT3q4UHmUy7wneDOXDPWSQb5EjM2HEjmaFopQX+i4zXijk0mrk9yDtAaXpnrXFDNJlfbizTJ0ZQp80N+pcffWrNulU2PSMdLdROGm82CSKjp0zU3ZTXkRUL0rXRqF5dFF3r6gkTEvJb5k39XAlE+NKZrQ7/TNaF8hlZeU1DkJheuyhil9tlDFVNL2SRFf8wp3jL/UDmmlRsNPnXCfkqrcqbFwK6ovmFqcOnsKUEQNZAE6WTpZy5FW6s4wIZ1Hok6WT9RMW42g3wph8XC7Gcd+JofZ2LLe1/R5Oq50/bhIWY9cva8yNbNBGw3VLaz3XhVKLNulBbq7DM0soL0mYtnUAVff7HgxX4clrDu1eiMXJryYpKprG2iqp/C4KlsxVk8xTWrqlF659opLyaO0Cr0HlbP9xvbCOh+lvVlnLTu46ocHYi2pel+IO2IG6Nmg4yfaI0lnB+2r5KZr4GZ1ziu2efXkaYITT81T68eZ904RctU2r1hLSiF1WmYiZzBZgEn7yT/6W8q2nHyCTouXSDmq1rHcPvB3E3ys46U8Fl8mdyudsw+ePbeIJ2Itx7ouCiWjBUUtm4Pnpn9Puop3+ah32Ewc8XD0lm/3M5J1OLwT/OPJkvaf91yMC75b7XD/2nvdTy0X0+9Vkd64sb+nZTJPs6eL2uG+FgoXfJJ+vNeZfdUWAAB8M0Ft2pb4bO6TUU2Sy+xYN8jc5zXxr/7t/LfaP4VtLmy+EEHtn4U2GTZfhn3Fiwd/xr//e60/m/svdni+xhv8vdafTVXS92f4L3Rhx7ZFPpdZVE4w/0zU2Fswl2J2uqnJqeEsGAAA/jOD27psr/6HJ3PHr4fr/cKI5O3vlf5sZrV/CsuuPiIZ1P5ZqPsLk6oLvcnYIPWTquTqNwCPv9CFJbW3/65+X2gQT2oSN3mcCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/Nf8CyWWK9YpgbbsAAAAASUVORK5CYII=' },
    { name: 'Banco do Brasil', logo: 'data:image/png;base64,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' },
    { name: 'Caixa', logo: 'data:image/jpeg;base64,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hie/7q3T5seLLxzG+Pstv+Z1T9EX8X/jK/szJ1hZ9q4+ktfl/l3VxVCdBUFT0izXLPzvkv8AMrZq2q629Znj2daLRNpjc15NqVtSYrE71RLdTN9yX5SywOktS0mkzfysy2bfsu97/QhavTTm3bvsnaPVxg38UeLe/wCZM/0Vfxf+Mh9m5OsJ3auPpLScp+U/4dGEXQVN05uWdn5900042zV12fAkaXR3w34pmEXV62menDESr5Yq0DwAg4npPh6Fbn9SVpp/ThLp7F3In4/JCvy+ef2zM2sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAg4npPh6Fbn9SVpp/ThLp7F3In4/JCvy+ef2zM2sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAg4npPh6Fbn9SVpp/ThLp7F3In4/JCvy+ef2zM2sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAg4npPh6Fbn9SVpp/ThLp7F3In4/JCvy+ef2zM2sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAg4npPh6Fbn9SVpp/ThLp7F3In4/JCvy+ef2zM2sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAg4npPh6Fbn9SVpp/ThLp7F3In4/JCvy+ef2zM2sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAg4npPh6Fbn9SVpp/ThLp7F3In4/JCvy+ef2zM2sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAg4npPh6Fbn9SVpp/ThLp7F3In4/JH6V+Xzz+2Zm1gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEHE9J8PQrc/qStNP6cPGOVLJLM2Jflex7TWbqxG57fQxNpniZc69jzex79d8WPZ8e7+HOvY83sPrvidnx7v4c69jzew+u+J2fHu/hzr2PN7D674nZ8e7+HOvY83sPrvidnx7v4c69jzew+u+J2fHu/hzr2PN7D674nZ8e7+HOvY83sPrvidnx7v4c69jzew+u+J2fHu/hzr2PN7D674nZ8e7+HOvY83sPrvidnx7v4c69jzew+u+J2fHu/hzr2PN7D674nZ8e7+HOvY83sPrvidnx7v4c69jzew+u+J2fHu/hzr2PN7D674nZ8e7+HOvY83sPrvidnx7v4c69jzew+u+J2fHu/hzr2PN7D674nZ8e7+HOvY83sPrvidnx7v4c69jzew+u+J2fHu/hzr2PN7D674nZ8e7+HOvY83sPrvidnx7v4c69jzew+u+J2fHu/hzr2PN7D674nZ8e7+HOvY83sPrvidnx7v4c69jzew+u+J2fHu/hzr2PN7D674nZ8e7+HOvY83sPrvidnx7v4c69jzew+u+J2fHu/hzr2PN7D674nZ8e7+HOvY83sPrvidnx7v4jVsoXbeb9fYiZdRvvM7k3FpeGkRvf/Z' },
    { name: 'Itaú', logo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAAA1VBMVEX/YQD/YgAAAGb///8AAFv/ZQAAAGgAAGUAAF4AAF8AAGMAAGEAAFzBwdStrcfGxtejo774+Pzt7fT4XwCfnLeEhKsAAFeRkbTsWxfZ2eYdC1++SS5UIFPwXAyNNkMuElyrQjekPzx+MEl2dqLuWxLlWBwAAFLj4+60tMjQ0N/CSyomDl3UUiWTOUFtKk8/GFhMHVjKTiWEM0W0RS94Lkw4FVtIHFbaVByaOz5eJFBqaph5eaEsLHdKSoU4OHwaGnFdXZIgIHFHR4ZWVo4yMnsODm1mJ05kK0+TAAAGB0lEQVR4nO2ca1faShSGm2TIJBMqEC4KgiKoCBUVrbaltLWl+P9/0slVSIaLqXNOjrvv82kYZ7myn5XMLZP97h0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAH2n9D3mFmAk5k4EQGTmTgRAZOZOBEBk5k4EQGTmTgRAZOZF4QTyHGK1djUvV/i5Mw3oPLw+64d9W+Pm4VBee66aNzLljr+Lp91Rt3Dy8PtF1u8g4zE5t1nI5OejctM4G+JPmH1k3vZHS62UveYWZirZHqZNzmkoVthI1F+/NEW6sl7zAzscZIp8dfLkMyw2+ra6zkHWYmZCWHf+Zj6UUfyVLyDjMTkpK7VxkJrchS8g4zE+mLP3i1El9Kh5KTwpMCJ7r5MX2j5B1mJlLXXlWhxJNSpePE62DVOEn3KHmHmYmUk54iJ0eEnNwrcvJAx4mmRomuczr9ySdVTswzKk4UTNhiJ4cFKk6OlDn5TMbJF2VOrsg4OVbm5JqKE40rUqKbjEofe6rqNpFm93mHmYnElSsbij0nBzScFEYKnUyIOOkqdHJXoOFkrNDJCREnilbFgZMjIk6UbLJFTj4ScXKj0MkXIk4U7Z4ETh6IOGkpdPKBiBNlU3vPiaDhRNkuWyCFhpPliwzuOK+9Z0yNhJNO7EQ4068zllkDF6tOqiScxMti8c3wqGWQwoVdZNZsuuqkQ8JJ/K6Yub4TYy7CcB3L3m7EYea3+kWzYhhi+cTRcsJngRKjbPl+rO/98v5WKU4/dGgYlVUnpyScnEVOfoQR1jwndtMvDbc+Rva+sc7JASUnOgtEGDMvQKvil0ovdGLQdcLNkmG4j/4D8xInYl6uRawM4MSc6Jxxs+j4BckJ9/pcxxGJ2YuwImzCTmzmUeS6xc5DJ+feb++24Tazf8yn/f7jgkXxh00jkz4OTSfWnuvD2dANR5SK/3PP4j/3h5Wo5xjUi74U6yJo6kvhi6AYjFY6mXHneX7yPgibs4GxwvuidbH6e7Dw5i+sFJRZ0AsFxb3YCY35yWnaSTPlZG/1t+F6ayLyTjq77pOkE39St8UJjfVONeXErpdr4WPiDbPlvuM9O83y9Lepz8MGhsW3ONFIONFSTrhjNaJxxxtoHV08/mxY3jjMxXk4TZuLLU5o7J/E+2zPTtJzNn9a4okqMtYIWtTtjU6o7LPF+7EbnXhW2I9++X1pGLaoWZudUNmPvd/lhH0bJjvZzU5uiDi52eGE1dIDz2YnVN7vPG13YsUL4EGzudMJlfeAva1O+CKorkwdxs7dXU6ovC8eb3US7ZP8tLz6RtKJXyVmCSdUzhV0NzgZnAePTrDccRv+PaFHz04xbDr3VsOsnnBC5fzJSHISTe8fG4yJaAm4sIU4L0dOrLDQtFjjeyXh5FIj4SQ+z7bipBgthZul5jS6Edzp7NdFPO6IeViqlOJBOnZC5DxbvAhccRK+6gn4ai+MFP4i0E3VxU6onHuMzseuONHZ856JtwZcbkZXoj5Wd+bPdYPK0onZonJmODpHHQ0mgRMePz3GV2c5Z6vMBnH8xX5U5wp3xckDGSfheXsxrfuENw1nv2ulZnN48cvvcn+Xm67b3BfFvt8ieFNoL/y6Yd2ygrpHsWbK9padRN9lCNsj3mzWheXvPVs8KheL/v604zcJ35lzi3lLZSdRR+i7DHXf74yoOFH4nVdyKH7LTlSdVDIJfQ+o7LvRGzrfjRZuFTkZE3KC79Df/Wv5ClL/9k07KVwpyWtxSymvhXaqv16KydNpLd62k8LodamDfCXmhFaeHK0w4a+yYpriklg+JT8T2ZhlyEKW9GGarc/rspHlHWYm5Mv3rGifuletP8jP1vrYPVufti7vMDOxLgAtSORXvezeto95Ml+fmXDwDD/+ctu9rBLO47cipqB1Pk3uTo56T+3r+w8tOzzcx7mwWh/uH9pPvaOTu8lZR9uVCjPvMDOxLZAVNWsSgG6o/jucqCDvMDMBJzJwIgMnMnAiAycycCIDJzJwIgMnMnAiAycAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPxP+Af5jJK1VQcqTwAAAABJRU5ErkJggg==' }
  ];
}

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <header id="home" class="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=80" alt="Pecuária e Fazendas" class="w-full h-full object-cover origin-center transform scale-105">
        <div class="absolute inset-0 bg-gradient-to-r from-brand-moss/90 via-brand-moss/70 to-transparent"></div>
        <div class="absolute inset-0 bg-black/30"></div>
      </div>
      
      <div class="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur border border-white/20 mb-6 hidden md:inline-flex">
            <span class="w-2 h-2 rounded-full bg-brand-light animate-pulse"></span>
            <span class="text-white text-sm font-medium tracking-wide">Tradição e Inovação no Campo</span>
          </div>
          <h1 class="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-6 drop-shadow-xl">
            Sindicato Rural de<br>
            <span class="text-brand-light uppercase">Campos Belos</span>
          </h1>
          <p class="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed drop-shadow-md">
            Fortalecendo o produtor rural, promovendo desenvolvimento, capacitação e tradição no agronegócio.
          </p>
          <div class="flex flex-col sm:flex-row gap-4">
            <a href="#sobre" class="px-8 py-4 bg-brand-light text-brand-moss rounded-full font-bold text-lg hover:bg-white transition-all duration-300 shadow-xl flex items-center justify-center gap-2 group">
              Saiba Mais <span class="material-icons group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </a>
            <a href="#associese" class="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-brand-moss transition-all duration-300 flex items-center justify-center gap-2">
              <span class="material-icons">diversity_3</span> Associe-se
            </a>
          </div>
        </div>
      </div>
      
      <!-- Wave transition -->
      <div class="absolute bottom-0 w-full text-brand-offwhite">
        <svg viewBox="0 0 1440 120" class="w-full h-auto" preserveAspectRatio="none" fill="currentColor">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </header>
  `
})
export class HeroComponent {}

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section id="sobre" class="py-24 bg-brand-offwhite relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="relative">
            <div class="absolute -left-4 -top-4 w-24 h-24 bg-brand-light/20 rounded-full blur-2xl"></div>
            <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80" alt="Fazenda Histórica" class="rounded-3xl shadow-2xl relative z-10 w-full object-cover aspect-square">
            <div class="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl z-20 hidden md:block">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 bg-brand-moss rounded-full flex items-center justify-center text-brand-light">
                  <span class="material-icons text-3xl">verified</span>
                </div>
                <div>
                  <p class="font-bold text-gray-900 text-2xl">60+ Anos</p>
                  <p class="text-sm text-gray-500">De Tradição Rural</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <span class="text-brand-moss font-semibold tracking-wider uppercase text-sm mb-2 block">Nossa Essência</span>
            <h2 class="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">Tradição que impulsiona o <span class="text-brand-moss">futuro</span></h2>
            <p class="text-gray-600 mb-8 leading-relaxed text-lg">
              Desde nossa fundação, o Sindicato Rural de Campos Belos tem sido o alicerce firme do produtor goiano. Trabalhamos incansavelmente para oferecer suporte, inovação e representatividade para transformar o campo.
            </p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <span class="material-icons text-brand-light text-3xl mb-3">track_changes</span>
                <h3 class="font-bold text-gray-900 mb-2">Missão</h3>
                <p class="text-sm text-gray-600">Defender e representar a classe produtora, garantindo sustentabilidade e prosperidade.</p>
              </div>
              <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <span class="material-icons text-brand-light text-3xl mb-3">visibility</span>
                <h3 class="font-bold text-gray-900 mb-2">Visão</h3>
                <p class="text-sm text-gray-600">Ser referência nacional em inovação, treinamento e fortalecimento comunitário rural.</p>
              </div>
            </div>

            <div class="border-t border-gray-200 pt-8 mt-8">
              <h3 class="font-bold text-gray-900 mb-6 text-xl">Presidência</h3>
              <div class="flex items-center gap-4 bg-white p-4 rounded-full shadow-sm border border-gray-50 inline-flex pr-8">
                <div class="w-16 h-16 rounded-full bg-brand-moss flex items-center justify-center text-white font-bold text-xl uppercase">OJ</div>
                <div>
                  <p class="font-bold text-gray-900">Orlando Gonçalves Junior</p>
                  <p class="text-sm text-brand-moss font-medium">Presidente</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  `
})
export class AboutComponent {}
