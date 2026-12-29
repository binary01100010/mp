import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { LegalNotice } from './components/legal-notice/legal-notice';
import { PrivacyDialog } from './components/dialogs/privacy-dialog/privacy-dialog';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full', title: 'G – Portfolio' },
  { path: 'impressum', component: LegalNotice, title: 'G – Impressum' },
  { path: 'datenschutz', component: PrivacyDialog, title: 'G – Datenschutzerklärung' },
  { path: '**', redirectTo: '' },
];
