import { TestBed } from '@angular/core/testing';
import { TemperatureStreamService } from './temperature-stream.service';
import { Subscription } from 'rxjs'; 
/**
 * Suite de pruebas para el servicio TemperatureStreamService.
 */
describe('TemperatureStreamService', () => {
  let service: TemperatureStreamService;

  beforeEach(() => {

    TestBed.configureTestingModule({});
    service = TestBed.inject(TemperatureStreamService);
  });

  it('The service should be created', () => {
    expect(service).toBeTruthy();
  });

  it('It should synchronously output an empty array of temperatures at startup.', () => {
    let initialValue: number[] = [];
    let subscription: Subscription;

    subscription = service.temperatures$.subscribe(t => {
        initialValue = t;
    });

    expect(initialValue).toEqual([]);

    subscription.unsubscribe();
  });


  it('It should generate a temperature between 15 and 100 (both included)', () => {
    const privateService: any = service; 
    const originalMathRandom = Math.random;

    Math.random = () => 0.000000001; 
    let tempMin = privateService.generateTemperature();
    expect(tempMin).toBe(15); 

    Math.random = () => 0.999999999;
    let tempMax = privateService.generateTemperature();
    expect(tempMax).toBe(100);

    Math.random = originalMathRandom;
  });
});