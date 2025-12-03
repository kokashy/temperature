import { Component } from '@angular/core';
import { TemperatureChartComponent } from '../temperature-chart/temperature-chart';
import { TemperatureHeader } from '../temperature-header/temperature-header';

@Component({
  selector: 'app-temperature-dashboard',
  standalone: true,
  imports: [TemperatureChartComponent,TemperatureHeader],
  templateUrl: './temperature-dashboard.html',
  styleUrl: './temperature-dashboard.scss',
})
export class TemperatureDashboard {

}
