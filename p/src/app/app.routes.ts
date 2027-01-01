import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Playground } from './components/playground/playground';
import { ElementOne } from './components/playground/element-one/element-one';
import { ElementTwo } from './components/playground/element-two/element-two';
import { LegalNotice } from './components/legal-notice/legal-notice';
import { PrivacyDialog } from './components/dialogs/privacy-dialog/privacy-dialog';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full', title: 'G – Portfolio' },
  { path: 'playground/element-1', component: ElementOne, title: 'G – Playground – Element 1' },
  { path: 'playground/element-2', component: ElementTwo, title: 'G – Playground – Element 2' },
  { path: 'playground', component: Playground, pathMatch: 'full', title: 'G – Playground' },
  { path: 'impressum', component: LegalNotice, title: 'G – Impressum' },
  { path: 'datenschutz', component: PrivacyDialog, title: 'G – Datenschutzerklärung' },
  { path: '**', redirectTo: '' },
];
