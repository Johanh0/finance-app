import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { AuthForm } from './auth-form/auth-form';

@Component({
  selector: 'app-auth',
  imports: [NgOptimizedImage, AuthForm],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {

}
