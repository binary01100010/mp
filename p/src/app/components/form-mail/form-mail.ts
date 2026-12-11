import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-mail',
  imports: [ReactiveFormsModule],
  templateUrl: './form-mail.html',
  styleUrl: './form-mail.scss',
})
export class FormMail {
  private http = inject(HttpClient);

  savedForm: {} = {};

  form = new FormGroup({
    name: new FormControl<string>('', [Validators.required, Validators.minLength(2)]),

    email: new FormControl<string>('', [Validators.required, Validators.email]),

    message: new FormControl<string>('', [Validators.required, Validators.minLength(2)]),
  });

  updateForm() {
    if (this.form.valid) {
      this.savedForm = this.form.getRawValue();

      this.http.post<{ success: boolean }>('/api/contact.php', this.savedForm).subscribe({
        next: (response) => {
          if (response.success) {
            console.log('E-Mail gesendet');
            this.form.reset();
          }
        },

        error: (error) => {
          console.error('Fehler beim Senden', error);
        },
      });
    }
  }
}
