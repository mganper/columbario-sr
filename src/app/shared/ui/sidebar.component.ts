import { Component, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { T } from '../../l10n/es';

interface NavEntry {
  label: string;
  route: string;
  icon: string;
  showUnreadCount?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside
      (mouseenter)="hovering.set(true)"
      (mouseleave)="hovering.set(false)"
      [class.w-68]="expanded()"
      [class.w-20]="!expanded()"
      class="h-full flex flex-col z-20 shrink-0 overflow-hidden bg-[#F3F6FC] dark:bg-slate-900 transition-[width] duration-300 ease-in-out"
    >
      <div class="px-4 pt-14 pb-4 flex justify-center">
        <div class="flex items-center gap-2 text-cofrade-primary dark:text-cofrade-secondary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-9 w-9 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 21v-4m0 0V5c0-1.1.9-2 2-2h11.5l4.5 4.5V21H3zM5 21v-4m4 4v-4m4 4v-4m4 4v-4"
            />
          </svg>
          @if (expanded()) {
            <span class="font-bold text-lg whitespace-nowrap">{{ t.appTitle }}</span>
          }
        </div>
      </div>

      <nav class="flex-1 flex flex-col px-2 space-y-1 mt-6 overflow-y-auto" [class.items-center]="!expanded()">
        @for (entry of navEntries; track entry.route) {
          <a
            [routerLink]="entry.route"
            routerLinkActive="bg-white dark:bg-slate-800 shadow-sm"
            [routerLinkActiveOptions]="{ exact: true }"
            [attr.title]="expanded() ? null : entry.label"
            [class.w-fit]="!expanded()"
            class="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 transition hover:text-cofrade-secondary hover:bg-white dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                [attr.d]="entry.icon"
              />
            </svg>
            @if (expanded()) {
              {{ entry.label }}
            }
            @if (entry.showUnreadCount && unreadCount() > 0) {
              <span
                [attr.aria-label]="t.sidebar.unreadAvisos"
                class="ml-auto inline-flex min-w-5 items-center justify-center rounded-full bg-red-600 px-1.5 py-0.5 text-xs font-semibold text-white"
              >
                {{ unreadCount() }}
              </span>
            }
          </a>
        }
      </nav>

      <nav class="flex flex-col px-2 pb-3 space-y-1" [class.items-center]="!expanded()">
        <button
          type="button"
          (click)="togglePinned()"
          [attr.title]="pinned() ? t.sidebar.pinIcons : t.sidebar.pinExpanded"
          [class.w-full]="expanded()"
          [class.w-fit]="!expanded()"
          class="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-cofrade-secondary hover:bg-white dark:hover:bg-slate-800 cursor-pointer transition whitespace-nowrap"
        >
          @if (pinned()) {
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
              />
            </svg>
          } @else {
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 5l7 7-7 7M5 5l7 7-7 7"
              />
            </svg>
          }
          @if (expanded()) {
            {{ pinned() ? t.sidebar.pinIcons : t.sidebar.pinExpanded }}
          }
        </button>
      </nav>
    </aside>
  `,
})
export class SidebarComponent {
  t = T;
  unreadCount = input(0);

  hovering = signal(false);
  pinned = signal(false);

  expanded = () => this.pinned() || this.hovering();

  togglePinned(): void {
    this.pinned.set(!this.pinned());
  }

  navEntries: NavEntry[] = [
    {
      label: T.sidebar.nichos,
      route: '/nichos',
      icon: 'M4 5h16v14H4zM4 10h16M4 15h16M9 5v14M15 5v14',
    },
    {
      label: T.sidebar.avisos,
      route: '/avisos',
      icon: 'M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
      showUnreadCount: true,
    },
    {
      label: T.sidebar.configuracion,
      route: '/configuracion',
      icon: 'M12 8a4 4 0 100 8 4 4 0 000-8zm8 4a8 8 0 01-.1 1.3l1.5 1.2-1.5 2.6-1.8-.7a8 8 0 01-2.2 1.3l-.3 1.9h-3l-.3-1.9a8 8 0 01-2.2-1.3l-1.8.7-1.5-2.6 1.5-1.2a8 8 0 010-2.6L6.8 9.5l1.5-2.6 1.8.7a8 8 0 012.2-1.3l.3-1.9h3l.3 1.9a8 8 0 012.2 1.3l1.8-.7 1.5 2.6-1.5 1.2A8 8 0 0120 12z',
    },
  ];
}
