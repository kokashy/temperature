import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemperatureChartComponent } from './temperature-chart';
import { TemperatureStreamService } from '../../services/temperature-stream.service';
import { of } from 'rxjs';

describe('TemperatureChartComponent', () => {
  let component: TemperatureChartComponent;
  let fixture: ComponentFixture<TemperatureChartComponent>;
  let mockService: Partial<TemperatureStreamService>;

  beforeEach(async () => {
    
    mockService = {
      temperatures$: of([20, 25, 30])
    };

    await TestBed.configureTestingModule({
      imports: [TemperatureChartComponent],
      providers: [
        { provide: TemperatureStreamService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TemperatureChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize temperatures from the stream', () => {
    expect(component['temperatures']()).toEqual([20, 25, 30]);
    expect(component['currentTemperature']()).toBe(30);
  });
});
