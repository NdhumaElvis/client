

import { Component, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { RouterOutlet } from '@angular/router';
import { Header } from "./shared/header/header";
import { AddTrip } from "./shared/add-trip/add-trip";
import { Trip } from "./shared/trip/trip";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, AddTrip, ReactiveFormsModule, Trip],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  trips: any[] = [];
  protected readonly title = signal('client');

  onTripAdded(trip: any) {
    this.trips.push(trip);
    console.log('Trip Added:', trip);
  }
}
