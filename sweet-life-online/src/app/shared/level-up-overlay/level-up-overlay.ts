import { Component, inject } from '@angular/core';
import { LevelUpService } from '../../core/services/level-up.service';
import { delay } from 'rxjs';

const COLORS = ['#ffd54f', '#ef5350', '#42a5f5', '#66bb6a', '#ab47bc', '#ff7043'];
@Component({
  imports: [],
  selector: 'app-level-up-overlay',
  styleUrl: './level-up-overlay.scss',
  templateUrl: './level-up-overlay.html',
  host: {  '(document:keydown.escape)': 'levelUpService.dismiss()' }
})
export class LevelUpOverlay {
  levelUpService = inject(LevelUpService);

  // confeti pieces with position, delay and duration.
  pieces = Array.from({ length: 36 }, () => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.8,
    duration: 2.2 + Math.random() * 1.6,
    color: COLORS[Math.floor(Math.random() * COLORS.length)]
  }));
}
