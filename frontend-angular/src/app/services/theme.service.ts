import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private isDark = signal<boolean>(true);
  isDarkMode = this.isDark.asReadonly();

  constructor() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      this.setLightTheme();
    } else {
      this.setDarkTheme();
    }
  }

  toggleTheme() {
    if (this.isDark()) {
      this.setLightTheme();
    } else {
      this.setDarkTheme();
    }
  }

  private setLightTheme() {
    this.isDark.set(false);
    document.body.classList.add('light-theme');
    localStorage.setItem('theme', 'light');
  }

  private setDarkTheme() {
    this.isDark.set(true);
    document.body.classList.remove('light-theme');
    localStorage.setItem('theme', 'dark');
  }
}
