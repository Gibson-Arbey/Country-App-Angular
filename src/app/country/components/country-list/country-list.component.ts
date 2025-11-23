import { Component, computed, input, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Country } from '../../interfaces/country.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-country-list',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './country-list.component.html',
})
export class CountryListComponent {
  countries = input.required<Country[]>();
  errorMessage = input<string | unknown | null>();
  isLoading = input<boolean>(false);
  isEmpty = input<boolean>(false);

  // Logica de la paginación
  pageSize = input<number>(10);
  currentPage = signal(1);

  // Lista paginada calculada
  paginatedCountries = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.countries().slice(start, start + this.pageSize());
  });

  totalPages = computed(() => 
    Math.ceil(this.countries().length / this.pageSize())
  );

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
    }
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
    }
  }
}
