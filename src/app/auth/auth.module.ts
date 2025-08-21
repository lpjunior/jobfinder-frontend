import { NgModule } from '@angular/core';
import { Login } from './login/login';

@NgModule({
  imports: [Login],
  exports: [Login]
})
export class AuthModule {}
