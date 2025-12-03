  import { ComponentFixture, TestBed } from '@angular/core/testing';
  import { TemperatureHeader } from './temperature-header';
  import { of } from 'rxjs';
  import { TemperatureStreamService } from '../../services/temperature-stream.service';

  describe('TemperatureHeader', () => {
    let component: TemperatureHeader;
    let fixture: ComponentFixture<TemperatureHeader>;
    let mockService: Partial<TemperatureStreamService>;

    beforeEach(async () => {
      mockService = { temperatures$: of([20, 40, 45]) };

      await TestBed.configureTestingModule({
        imports: [TemperatureHeader],
        providers: [{ provide: TemperatureStreamService, useValue: mockService }]
      }).compileComponents();

      fixture = TestBed.createComponent(TemperatureHeader);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should calculate stats correctly', () => {
      // La función stats se actualiza con el observable del servicio
      const stats = component.stats();
      expect(stats.min).toBe(20);
      expect(stats.max).toBe(45);
      expect(stats.avg).toBe(35);
    });

    it('should return correct CSS class for min/max/avg', () => {
      expect(component.getStatClass('min')).toBe('temperature-header-green');
      expect(component.getStatClass('max')).toBe('temperature-header-green');
      expect(component.getStatClass('avg')).toBe('temperature-header-green');
    });
  });
