import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Ministers } from './ministers';

describe('Ministers', () => {
  let component: Ministers;
  let fixture: ComponentFixture<Ministers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ministers],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(Ministers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
