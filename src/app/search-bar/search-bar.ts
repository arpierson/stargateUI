import { Component, signal, computed } from '@angular/core';
import { form, FormField, submit } from '@angular/forms/signals';
import { AstronautDutyService } from '../stargateApi';

interface SearchBarData {
  category: string;
  queryText: string;
}

@Component({
  selector: 'app-search-bar',
  imports: [FormField],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})

export class SearchBar {
  searchBarModel = signal<SearchBarData>({
    category: '',
    queryText: '',
  });

  constructor(private astronautDutyService: AstronautDutyService){}

  searchBar = form(this.searchBarModel);

  categorySelection = signal('');
  searchText = signal('');
  isSubmitButtonDisabled = computed(() => this.categorySelection() === '' || this.searchText() === '');

  async onSubmit(event: Event){
    event.preventDefault();

    submit(this.searchBar, async () =>{
      const formData = this.searchBarModel();

      try {
        if (formData.category === "getDutyByName") {
          this.astronautDutyService.setAstronautDutiesByNameObservable(formData.queryText);
        }
      }
      catch (error) {
        console.log(error);
      }
    });
  }
}
