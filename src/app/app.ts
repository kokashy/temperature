import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TemperatureDashboard } from './components/temperature-dashboard/temperature-dashboard';

@Component({
 selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TemperatureDashboard],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
 
}
