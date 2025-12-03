import { Component, computed, OnInit, signal } from '@angular/core';
import { TemperatureStreamService } from '../../services/temperature-stream.service';
import { Subject, takeUntil } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-temperature-header',
  imports: [CommonModule],
  templateUrl: './temperature-header.html',
  styleUrl: './temperature-header.scss',
})
export class TemperatureHeader implements OnInit {

  // Signal holding the current values of min, max, and avg
  public stats = signal({ min: 0, max: 0, avg: 0 });

  private destroy$ = new Subject<void>();

  constructor(private temperatureStream: TemperatureStreamService) { }

  ngOnInit(): void {
  
    this.temperatureStream.temperatures$
      .pipe(takeUntil(this.destroy$))
      .subscribe(arr => {
        if (!arr.length) return;
        console.log(arr)
        const min = Math.min(...arr);
        const max = Math.max(...arr);
        const avg = +(arr.reduce((a,b) => a+b, 0) / arr.length).toFixed(2);

        this.stats.set({ min, max, avg });
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

   /**
   * Returns the global CSS class according to the rules:
   * - red if min is between 30–40 or max is between 80–100
   * - green otherwise
   */
  public getGlobalStatClass(): string {
    const { min, max } = this.stats();
    if ((min >= 30 && min <= 40) || (max >= 80 && max <= 100)) {
      return 'temperature-header-red';
    }
    return 'temperature-header-green';
  }

  /**
   * Returns the CSS class for each individual statistic
   */
  public getStatClass(field: 'min' | 'max' | 'avg'): string {
    const { min, max, avg } = this.stats();

    if (field === 'min' && min >= 30 && min <= 40) return 'temperature-header-red';
    if (field === 'max' && max >= 80 && max <= 100) return 'temperature-header-red';
    if (field === 'avg' && (avg < 30 || avg > 80)) return 'temperature-header-red';

    return 'temperature-header-green';
  }
}
