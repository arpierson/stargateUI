import { Component, Signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AstronautDutyService } from '../stargateApi';


export interface IAstronautDutyModel {
  id: number;
  dutyStartDate: Date;
  dutyEndDate: Date | null;
  rank: string;
  dutyTitle: string;
  personId: number;
}

export interface IAstronautPerson {
  id: number;
  name: string;
  currentRank: string;
  currentDutyTitle: string;
}

export interface IAstronautDutyResponse {
  astronautDuties: IAstronautDutyModel[];
  person: IAstronautPerson;
  success: boolean;
  message: string;
  responseCode: number;
}

@Component({
  selector: 'app-astronaut-duty',
  imports: [DatePipe, FormsModule],
  templateUrl: './astronaut-duty.html',
  styleUrl: './astronaut-duty.css',
})

export class AstronautDuty {
  astronautDutyResponse: Signal<IAstronautDutyResponse>;
  errorData: Signal<string | null>;

  constructor(private astronautDutyService: AstronautDutyService){
  }

  ngOnInit() {
    this.astronautDutyResponse = this.astronautDutyService.astronautDutyData;
    this.errorData = this.astronautDutyService.errorData;

    console.log(this.errorData);
  }
}
