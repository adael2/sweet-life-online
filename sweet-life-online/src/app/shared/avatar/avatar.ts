import { Component, Input } from '@angular/core';
import { Appearance } from '../../core/models/character.model';

@Component({
  imports: [],
  selector: 'app-avatar',
  styleUrl: './avatar.scss',
  templateUrl: './avatar.html',
})
export class Avatar {
  @Input({ required: true }) appearance!: Appearance;

  private readonly widths: Record<string, number> = {
    body_01: 70, body_02: 84, legs_03: 100,
  };

  private readonly outfits: Record<string, { shirt: string, pants: string }> = {
    outfit_01: { shirt: '#4a90d9', pants: '#3b4252' }, // Casual outfit with blue shirt and dark pants
    outfit_02: { shirt: '#f0a202', pants: '#d4af37' }, // Formal outfit with golden shirt and yellow pants
    outfit_03: { shirt: '#e74c3c', pants: '#2c3e50' }, // Sporty outfit with red shirt and dark pants
    outfit_04: { shirt: '#9b59b6', pants: '#34495e' }, // Adventure outfit with purple shirt and dark pants
  }

  get torsoW() { return this.widths[this.appearance.body] || 70; }
  get torsoX() { return (200 - this.torsoW) / 2; }

  get armLeftX() { return this.torsoX - 14; }
  get armRightX() { return this.torsoX + this.torsoW - 2; }

  get legLeftX() { return 100 - this.torsoW / 4 - 13; }
  get legRightX() { return 100 + this.torsoW / 4 - 13; }

  get shirt() {
    const outfit = this.outfits[this.appearance.outfit];
    return outfit ? outfit.shirt : '#4a90d9'; // Default to blue shirt if outfit not found
  }
  
  get pants() {
    const outfit = this.outfits[this.appearance.outfit];
    return outfit ? outfit.pants : '#3b4252'; // Default to dark pants if outfit not found
  }
}
