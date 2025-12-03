import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemperatureDashboard } from './temperature-dashboard';

describe('TemperatureDashboard', () => {
  let component: TemperatureDashboard;
  let fixture: ComponentFixture<TemperatureDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemperatureDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemperatureDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
