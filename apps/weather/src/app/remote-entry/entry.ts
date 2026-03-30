import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  selector: 'weather-entry',
  template: `
    <div style="padding: 2rem; font-family: sans-serif;">
      <h2>Tiempo Actual — Open-Meteo</h2>
      <p *ngIf="loading">Cargando...</p>
      <p *ngIf="errorMsg" style="color:red;">{{ errorMsg }}</p>
      <div *ngIf="weather && !loading">
        <div style="font-size:3rem; font-weight:bold;">
          {{ weather.current_weather.temperature }}°C
        </div>
        <p>💨 Viento: {{ weather.current_weather.windspeed }} km/h</p>
        <p>📍 Madrid</p>
      </div>
    </div>
  `,
})
export class RemoteEntry implements OnInit {
  private http = inject(HttpClient);

  private cdr = inject(ChangeDetectorRef); // Puesto para que el compònente vuelva a cargar
  weather: any = null;
  loading = true;
  errorMsg = '';

  ngOnInit() {
    this.http
      .get('https://api.open-meteo.com/v1/forecast?latitude=40.4&longitude=-3.7&current_weather=true')
      .subscribe({
        next: (data) => {
          this.weather = data;
          this.loading = false;
          this.cdr.detectChanges(); // para que el render vuelva a cargar
        },
        error: (err) => {
          this.errorMsg = 'Error: ' + err.message;
          this.loading = false;
          this.cdr.detectChanges();
        },
      });
  }
}