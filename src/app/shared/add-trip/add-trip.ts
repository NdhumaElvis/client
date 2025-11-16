import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

declare var bootstrap: any;

@Component({
  selector: 'app-add-trip',
  imports: [ReactiveFormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css',
})
export class AddTrip {
  tripForm: FormGroup;
  @Output() tripAdded = new EventEmitter<any>();

  constructor(private fb: FormBuilder) {

    this.tripForm = this.fb.group({
      tripId: ['', Validators.required],
      vehicle: ['', Validators.required],
      driver: ['', Validators.required],
      startLocation: ['', Validators.required],
      endLocation: ['', Validators.required],
      startTime: ['', Validators.required],
      endTime: ['', Validators.required],
      status: ['pending', Validators.required],
      notes: ['']
    });
  }

    submit() {
    if (this.tripForm.valid) {
      this.tripAdded.emit(this.tripForm.value);
      this.tripForm.reset({ status: 'pending' });

      // Close modal manually
      const modalEl = document.getElementById('addTripModal');
      const modal = bootstrap.Modal.getInstance(modalEl);
      modal?.hide();
    }
  }

}
