import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LevelUpService {
  /** Level reached; null = no celebration visible */
  readonly level = signal<number | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  show(level: number) {
    clearTimeout(this.timer);
    this.level.set(level);
    this.timer = setTimeout(() => this.dismiss(), 4500);
  }

  dismiss() {
    clearTimeout(this.timer);
    this.level.set(null);
  }
}