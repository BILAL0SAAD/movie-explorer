import { Component, Input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

export type IconName =
  | 'search'
  | 'close'
  | 'heart'
  | 'star'
  | 'sun'
  | 'moon'
  | 'film'
  | 'chevron-down'
  | 'play'
  | 'check'
  | 'alert'
  | 'user'
  | 'logout';

/**
 * One icon set, one stroke weight, drawn on a 24px grid.
 * Solid variants are filled with currentColor; everything else is stroked.
 */
const PATHS: Record<IconName, string> = {
  search:
    '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  heart:
    '<path d="M12 20.5l-1.2-1.08C6.3 15.4 3.5 12.9 3.5 9.78 3.5 7.3 5.4 5.4 7.8 5.4c1.37 0 2.7.64 3.56 1.65h1.28c.86-1.01 2.19-1.65 3.56-1.65 2.4 0 4.3 1.9 4.3 4.38 0 3.12-2.8 5.62-7.3 9.65L12 20.5z"/>',
  star: '<path d="M12 3.6l2.6 5.27 5.82.85-4.21 4.1.99 5.79L12 16.88l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85L12 3.6z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.1M12 19.3v2.1M4.2 4.2l1.5 1.5M18.3 18.3l1.5 1.5M2.6 12h2.1M19.3 12h2.1M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5"/>',
  moon: '<path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8z"/>',
  film: '<rect x="3" y="4.5" width="18" height="15" rx="2.2"/><path d="M3 9.3h18M3 14.7h18M7.6 4.5v15M16.4 4.5v15"/>',
  'chevron-down': '<path d="M6 9.5l6 6 6-6"/>',
  play: '<path d="M8 5.6l10.5 6.4L8 18.4V5.6z"/>',
  check: '<path d="M4.8 12.5l4.6 4.6L19.2 7.3"/>',
  alert:
    '<path d="M12 3.8L1.9 20.2h20.2L12 3.8z"/><path d="M12 10v4"/><circle cx="12" cy="17.2" r="0.1"/>',
  user:
    '<circle cx="12" cy="8.2" r="3.9"/><path d="M4.6 20.2a7.4 7.4 0 0 1 14.8 0"/>',
  logout:
    '<path d="M15.2 16.4l4.3-4.4-4.3-4.4"/><path d="M19.5 12H9.3"/><path d="M11.6 4.5H6.3a1.8 1.8 0 0 0-1.8 1.8v11.4a1.8 1.8 0 0 0 1.8 1.8h5.3"/>',
};

/** Icons that read better filled than stroked. */
const SOLID: IconName[] = ['heart', 'star', 'play'];

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `<span class="icon" [innerHTML]="svg"></span>`,
  styles: [
    `
      .icon {
        display: inline-flex;
        line-height: 0;
      }
      .icon ::ng-deep svg {
        display: block;
      }
    `,
  ],
})
export class IconComponent {
  @Input({ required: true }) set name(value: IconName) {
    this._name = value;
    this.render();
  }
  /** Rendered size in px. */
  @Input() set size(value: number | string) {
    this._size = Number(value);
    this.render();
  }
  /** Force the filled variant on/off. */
  @Input() set solid(value: boolean) {
    this._solid = value;
    this.render();
  }

  private _name: IconName = 'film';
  private _size = 20;
  private _solid: boolean | null = null;

  svg: SafeHtml = '';

  constructor(private sanitizer: DomSanitizer) {}

  private render(): void {
    const filled =
      this._solid === null ? SOLID.includes(this._name) : this._solid;

    const markup =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${this._size}" ` +
      `height="${this._size}" viewBox="0 0 24 24" ` +
      `fill="${filled ? 'currentColor' : 'none'}" ` +
      `stroke="currentColor" stroke-width="${filled ? 0 : 1.75}" ` +
      `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ` +
      `focusable="false">${PATHS[this._name]}</svg>`;

    this.svg = this.sanitizer.bypassSecurityTrustHtml(markup);
  }
}
