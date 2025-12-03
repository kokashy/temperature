import {
  Component,
  ViewChild,
  ElementRef,
  signal,
  AfterViewInit,
  OnDestroy,
  ChangeDetectionStrategy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { TemperatureStreamService } from '../../services/temperature-stream.service';

declare var Chart: any;

@Component({
  selector: 'app-temperature-chart',
  templateUrl: './temperature-chart.html',
  styleUrls: ['./temperature-chart.scss'],
  imports: [CommonModule],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class TemperatureChartComponent implements AfterViewInit, OnDestroy {
  @ViewChild('myChart') private chartRef!: ElementRef<HTMLCanvasElement>;

  private chart: any | undefined;
  public isLoading = signal<boolean>(true);
  private temperatures = signal<number[]>([22, 19, 24, 28, 25, 30, 26]);
  public currentTemperature = signal<number | null>(null);
  private destroy$ = new Subject<void>();

  constructor(private temperatureStream: TemperatureStreamService) { }

  ngAfterViewInit(): void {
    this.loadChartLibrary();

    // Suscribirse al stream de temperaturas; tomamos las últimas 7 lecturas
    this.temperatureStream.temperatures$
      .pipe(takeUntil(this.destroy$))
      .subscribe((arr: number[]) => {
        const last20 = arr.slice(-20);
        // actualizamos el signal
        this.temperatures.set(last20);

        this.currentTemperature.set(last20[last20.length - 1] ?? null);
        // si la gráfica ya existe, actualizamos datos y etiquetas
        if (this.chart) {
          this.chart.data.datasets[0].data = this.temperatures();
          this.chart.data.labels = this.makeLabels(this.temperatures());
          this.chart.update();
        }
      });
  }



  private loadChartLibrary(): void {
    if (typeof Chart !== 'undefined') {
      this.initChart();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
    script.async = true;
    script.onload = () => {
      this.initChart();
    };
    script.onerror = () => {
      console.error('Error al cargar Chart.js');
      this.isLoading.set(false);
    };
    document.body.appendChild(script);
  }

  private initChart(): void {
    if (!this.chartRef) return;
    const ctx = this.chartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    this.isLoading.set(false);

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.makeLabels(this.temperatures()),
        datasets: [
          {
            label: 'Temperatura (°C)',
            data: this.temperatures(),
            borderColor: 'rgb(37, 99, 235)',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            borderWidth: 2,
            pointBackgroundColor: '#ffffff',
            pointBorderColor: 'rgb(37, 99, 235)',
            pointRadius: 4,
            pointHoverRadius: 6,
            fill: true,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            labels: {
              usePointStyle: true,
              boxWidth: 8
            }
          },
          tooltip: {
            backgroundColor: 'rgba(17, 24, 39, 0.9)',
            padding: 12,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              label: (context: any) => ` ${context.parsed.y}°C`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: false,
            grid: { color: 'rgba(0, 0, 0, 0.05)' },
            ticks: { callback: (v: any) => `${v}°` }
          },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // genera etiquetas sencillas según la longitud del array: ["#1","#2",...]
  private makeLabels(data: number[]): string[] {
    return data.map((_, i) => `#${i + 1}`);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();

    if (this.chart) {
      this.chart.destroy();
    }
  }
}
