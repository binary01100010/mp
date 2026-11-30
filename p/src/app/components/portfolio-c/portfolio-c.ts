import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-portfolio-c',
  imports: [TranslatePipe],
  templateUrl: './portfolio-c.html',
  styleUrl: './portfolio-c.scss',
})
export class PortfolioC {
  elements = [
    {
      projectName: 'Sportpeak',
      projectType: 'WEBSITE',
      projectTechno: 'Angular|TypeScript|Supabase',
      projectMotivation: 'P_TEXT_FOUR',
      projectIMG: 'icons/pc_sportpeak.png',
    },
    {
      projectName: 'Sportpeak',
      projectType: 'MOBILE',
      projectTechno: 'Ionic|Angular|TypeScript|Supabase',
      projectMotivation: 'P_TEXT_FIVE',
      projectIMG: 'icons/telefon_sportpeak.png',
    },
    {
      projectName: 'Sportpeak',
      projectType: 'Desktop',
      projectTechno: 'Electron|Angular|TypeScript|Supabase',
      projectMotivation: 'P_TEXT_SIX',
      projectIMG: 'icons/pc_sportpeak.png',
    },
    {
      projectName: 'Portfolio',
      projectType: 'WEBSITE',
      projectTechno: 'Angular|TypeScript|Supabase',
      projectMotivation: 'P_TEXT_SEVEN',
      projectIMG: 'icons/pc_portfolio.png',
    },
  ];
}
