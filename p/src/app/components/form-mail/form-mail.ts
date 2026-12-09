import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-mail',
  imports: [ReactiveFormsModule],
  templateUrl: './form-mail.html',
  styleUrl: './form-mail.scss',
})
export class FormMail {
  constructor() {
    // this.updateProfile();
    console.log(this.profileForm.value);
  }
  // form = new FormGroup({
  //   name: new FormControl(''),
  //   email: new FormControl(''),
  //   message: new FormControl(''),
  // });

  profileForm = new FormGroup({
    firstname: new FormControl(''),
    address: new FormGroup({
      street: new FormControl(''),
    }),
  });

  updateProfile() {
    this.profileForm.patchValue({
      firstname: 'Nancy',
      address: {
        street: '123 Drew Street',
      },
    });

    console.log(this.profileForm.value);
  }
}
