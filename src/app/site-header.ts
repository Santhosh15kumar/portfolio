import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-site-header',
  standalone: true,
  template: `
    <header class="site-header">
      <a class="brand" href="#home" aria-label="Santhosh Kumar, home">
        <span class="brand-mark" aria-hidden="true">S<span>.</span></span>
        <span class="brand-name">Santhosh Kumar</span>
      </a>
      <button class="menu-toggle" type="button" (click)="menuOpen.update(open => !open)"
        [attr.aria-expanded]="menuOpen()" aria-controls="primary-navigation" aria-label="Toggle navigation">
        <span></span><span></span>
      </button>
      <nav id="primary-navigation" class="nav-links" [class.is-open]="menuOpen()" aria-label="Main navigation">
        <a href="#about" (click)="closeMenu()">About</a>
        <a href="#skills" (click)="closeMenu()">Skills</a>
        <a href="#work" (click)="closeMenu()">Work</a>
        <a href="#how-i-work" (click)="closeMenu()">How I work</a>
        <a href="#experience" (click)="closeMenu()">Journey</a>
        <a class="nav-contact" href="#contact" (click)="closeMenu()">Let’s talk <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  `,
  styleUrl: './site-header.scss',
})
export class SiteHeader {
  protected readonly menuOpen = signal(false);

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
