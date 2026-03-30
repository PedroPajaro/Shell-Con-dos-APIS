import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  selector: 'pokemon-entry',
  template: `
    <div class="pokemon-mfe">
      <h2>Pokédex <span class="badge">PokeAPI</span></h2>
      <div class="search-bar">
        <input [(ngModel)]="query" placeholder="Busca un Pokémon..." 
               (keyup.enter)="search()" />
        <button (click)="search()">Buscar</button>
      </div>
      <div *ngIf="pokemon" class="pokemon-card">
        <img [src]="pokemon.sprites.front_default" [alt]="pokemon.name"/>
        <h3>{{ pokemon.name | titlecase }}</h3>
        <p>Altura: {{ pokemon.height / 10 }} m · Peso: {{ pokemon.weight / 10 }} kg</p>
        <div class="types">
          <span *ngFor="let t of pokemon.types" class="type-badge">
            {{ t.type.name }}
          </span>
        </div>
        <div class="stats">
          <div *ngFor="let s of pokemon.stats" class="stat">
            <span>{{ s.stat.name }}</span>
            <div class="bar">
              <div class="fill" [style.width.%]="s.base_stat / 2"></div>
            </div>
            <span>{{ s.base_stat }}</span>
          </div>
        </div>
      </div>
      <p *ngIf="error" class="error">{{ error }}</p>
    </div>
  `,
})
export class RemoteEntry {
  private http = inject(HttpClient);
  query = '';
  pokemon: any = null;
  error = '';

  search() {
    this.error = '';
    this.http
      .get(`https://pokeapi.co/api/v2/pokemon/${this.query.toLowerCase()}`)
      .subscribe({
        next: (data) => (this.pokemon = data),
        error: () => (this.error = 'Pokémon no encontrado'),
      });
  }
}