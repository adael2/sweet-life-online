import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LevelUpOverlay } from './level-up-overlay';

describe('LevelUpOverlay', () => {
  let component: LevelUpOverlay;
  let fixture: ComponentFixture<LevelUpOverlay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LevelUpOverlay],
    }).compileComponents();

    fixture = TestBed.createComponent(LevelUpOverlay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
