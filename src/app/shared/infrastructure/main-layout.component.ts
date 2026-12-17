import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../ui/sidebar.component';
import { ButtonComponent } from '../ui/button.component';
import { LayoutService } from '../../core/layout.service';
import { AvisoListViewModel } from '../../features/aviso/presentation/viewmodels/aviso-list.viewmodel';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, ButtonComponent, CommonModule],
  template: `
    <div
      class="h-screen w-full flex overflow-hidden font-roboto bg-[#F3F6FC] dark:bg-slate-900 transition-colors duration-300 relative"
    >
      <app-sidebar [unreadCount]="avisos.unreadCount()" />

      <div class="flex-1 flex flex-col min-w-0">
        <header
          class="h-20 flex items-center px-8 justify-between shrink-0 drag-region titlebar-safe-area bg-[#F3F6FC] dark:bg-slate-900 transition-colors duration-300"
        >
          <h2 class="text-2xl font-normal text-gray-700 dark:text-gray-100">
            {{ layoutService.title() }}
          </h2>

          <div class="flex items-center gap-4 no-drag">
            @if (layoutService.actionsTemplate(); as actions) {
              <ng-container [ngTemplateOutlet]="actions" />
            }

            @if (layoutService.createLabel()) {
              <app-button
                variant="primary"
                size="md"
                [disabled]="layoutService.createDisabled()"
                (clicked)="layoutService.runCreate()"
              >
                <div class="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                  {{ layoutService.createLabel() }}
                </div>
              </app-button>
            }
          </div>
        </header>

        <main
          class="flex-1 bg-white dark:bg-slate-800 rounded-tl-3xl shadow-sm border-t border-l border-gray-100 dark:border-slate-700 overflow-hidden flex flex-col relative z-0"
        >
          <div class="flex-1 overflow-y-auto p-8">
            <router-outlet />
          </div>
        </main>
      </div>
    </div>
  `,
})
export class MainLayoutComponent implements OnInit, OnDestroy {
  layoutService = inject(LayoutService);
  readonly avisos = inject(AvisoListViewModel);

  ngOnInit(): void {
    this.avisos.startWatchingChanges();
    void this.avisos.load();
  }

  ngOnDestroy(): void {
    this.avisos.stopWatchingChanges();
  }
}