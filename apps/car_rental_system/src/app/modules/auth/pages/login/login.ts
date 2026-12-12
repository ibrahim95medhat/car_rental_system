import { Component, effect, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LibButton, LibInput } from '@ui-lib';
import { TranslocoPipe } from '@jsverse/transloco';
import { LoginStore } from './store/login.store';
import {
  form,
  required,
  SchemaPathTree,
  FormField,
  FormRoot,
  FieldTree,
  TreeValidationResult,
  email,
} from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { User } from '../../../../core/models';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    LibButton,
    LibInput,
    TranslocoPipe,
    FormField,
    FormRoot,
  ],
  templateUrl: './login.html',
  providers: [LoginStore],
})
export class Login {
  protected readonly store = inject(LoginStore);

  loginModel = signal({
    email: '',
    password: '',
  });

  loginSchema = (
    sp: SchemaPathTree<{
      email: string;
      password: string;
    }>,
  ) => {
    required(sp.email, { message: 'Email is required' });
    email(sp.email, { message: 'Please enter a valid email address' });
    required(sp.password, { message: 'Password is required' });
  };

  handleSuccessLogin(token: string, user: User) {
    this.store.tokenService.setToken(token);
    this.store.tokenService.setRole(user.role);
    this.store.authState.setUser(user);
    this.store.router.navigate(
      user.role === 'admin' ? ['/admin/users'] : ['/cars'],
    );
  }

  clear() {
    console.log('لاثبخقث form error', this.loginForm.email().touched());

    // this.loginModel.set({
    //   email: '',
    //   password: '',
    // });
    this.loginForm().reset({
      email: '',
      password: '',
    });

    console.log(
      'form error',
      this.loginForm().errors(),
      'form',
      this.loginForm.email().errors(),
    );
  }

  loginSubmit = {
    submission: {
      action: async (
        field: FieldTree<{ email: string; password: string }>,
      ): Promise<TreeValidationResult> => {
        try {
          const value = field().value();
          const result = await firstValueFrom(
            this.store.authService.login(value, this.store.selectedRole()),
          );
          if (result.token && result.user) {
            this.handleSuccessLogin(result.token, result.user);
          }
        } catch (err: unknown) {
          const message =
            (err as { error?: { message?: string } })?.error?.message ??
            'Invalid credentials. Please try again.';
          return { kind: 'serverError', message, fieldTree: field.email };
        }

        // field().reset({
        //   email: '',
        //   password: '',
        // });
      },
    },
  };

  loginForm = form(this.loginModel, this.loginSchema, this.loginSubmit);

  x = effect(() => {
    console.log(this.loginForm.email().touched());
  });
}
