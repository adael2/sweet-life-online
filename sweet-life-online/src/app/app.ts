import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { XpBar } from './shared/xp-bar/xp-bar';
import { LevelUpOverlay } from './shared/level-up-overlay/level-up-overlay';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, XpBar, LevelUpOverlay],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
