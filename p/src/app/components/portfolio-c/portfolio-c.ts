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
      projectGitHubLink: 'https://github.com/binary01100010',
      projectTest: 'LIVE_TEST',
      projectStatus: 'Forbidden',
      projectStatusBtnAllowed: 'PROJECT_STATUS_BTN_ALLOWED',
      projectStatusBtnForbidden: 'PROJECT_STATUS_BTN_FORBIDDEN',
    },
    {
      projectName: 'Sportpeak',
      projectType: 'MOBILE',
      projectTechno: 'Ionic|Angular|TypeScript|Supabase',
      projectMotivation: 'P_TEXT_FIVE',
      projectIMG: 'icons/telefon_sportpeak.png',
      projectGitHubLink: 'https://github.com/binary01100010',
      projectTest: 'LIVE_TEST',
      projectStatus: 'Forbidden',
      projectStatusBtnAllowed: 'PROJECT_STATUS_BTN_ALLOWED',
      projectStatusBtnForbidden: 'PROJECT_STATUS_BTN_FORBIDDEN',
    },
    {
      projectName: 'Sportpeak',
      projectType: 'Desktop',
      projectTechno: 'Electron|Angular|TypeScript|Supabase',
      projectMotivation: 'P_TEXT_SIX',
      projectIMG: 'icons/pc_sportpeak.png',
      projectGitHubLink: 'https://github.com/binary01100010',
      projectTest: 'LIVE_TEST',
      projectStatus: 'Forbidden',
      projectStatusBtnAllowed: 'PROJECT_STATUS_BTN_ALLOWED',
      projectStatusBtnForbidden: 'PROJECT_STATUS_BTN_FORBIDDEN',
    },
    {
      projectName: 'Portfolio',
      projectType: 'WEBSITE',
      projectTechno: 'Angular|TypeScript|Supabase',
      projectMotivation: 'P_TEXT_SEVEN',
      projectIMG: 'icons/pc_portfolio.png',
      projectGitHubLink: 'https://github.com/binary01100010/mp',
      projectTest: 'LIVE_TEST',
      projectStatus: 'Allowed',
      projectStatusBtnAllowed: 'PROJECT_STATUS_BTN_ALLOWED',
      projectStatusBtnForbidden: 'PROJECT_STATUS_BTN_FORBIDDEN',
    },
  ];
}
