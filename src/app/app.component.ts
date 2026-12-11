import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from './shared/ui/toast.component';
import { ConfirmationModalComponent } from './shared/ui/confirmation-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastComponent, ConfirmationModalComponent],
  template: `
    <router-outlet />

    <app-toast />
    <app-confirmation-modal />
  `,
})
export class AppComponent {}