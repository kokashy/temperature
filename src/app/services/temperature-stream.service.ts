import { Injectable } from '@angular/core';
import { BehaviorSubject, interval } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TemperatureStreamService {
  private values: number[] = [];
  private subject = new BehaviorSubject<number[]>([]);

  temperatures$ = this.subject.asObservable();

  constructor() {
    interval(3000).subscribe(() => {
      const newValue = this.generateTemperature();
      this.pushValue(newValue);
    });
  }

  private generateTemperature(): number {
    return Math.floor(Math.random() * 86) + 15
  }

  private pushValue(value: number) {
    this.values.push(value);

    if (this.values.length > 20) {
      this.values.shift();
    }

    this.subject.next([...this.values]);
  }
}