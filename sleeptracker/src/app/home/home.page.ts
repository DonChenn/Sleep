import { Component } from '@angular/core';
import {
    IonHeader,
    IonTitle,
    IonContent,
    IonToolbar,
    IonDatetime,
    IonButton,
} from '@ionic/angular/standalone';
import { SleepService } from '../services/sleep.service';
import { SleepData } from '../data/sleep-data';
import { OvernightSleepData } from '../data/overnight-sleep-data';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-home',
    templateUrl: 'home.page.html',
    styleUrls: ['home.page.css'],
    imports: [
        IonHeader,
        IonTitle,
        IonContent,
        IonToolbar,
        IonDatetime,
        FormsModule,
        IonButton,
    ],
})
export class HomePage {
    startSleep: string = new Date().toISOString();
    endSleep: string = new Date().toISOString();

    constructor(public sleepService: SleepService) {}
    ngOnInit() {}

    logSleep() {
        const sleepLog = new OvernightSleepData(
            new Date(this.startSleep),
            new Date(this.endSleep),
        );

        this.sleepService.logOvernightData(sleepLog);
    }
}
