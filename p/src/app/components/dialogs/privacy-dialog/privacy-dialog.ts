import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-privacy-dialog',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './privacy-dialog.html',
  styleUrl: './privacy-dialog.scss',
})
export class PrivacyDialog {
  private route = inject(ActivatedRoute);

  get returnFragment(): 'mailRequest' | 'footer' {
    return this.route.snapshot.queryParamMap.get('from') === 'contact' ? 'mailRequest' : 'footer';
  }
}
