import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StanfordSleepinessData } from '../data/stanford-sleepiness-data';
import { SleepService } from '../services/sleep.service';
import {
    IonContent,
    IonRange,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonDatetime,
} from '@ionic/angular/standalone';

@Component({
    selector: 'app-sleepiness',
    templateUrl: './sleepiness.page.html',
    styleUrls: ['./sleepiness.page.scss'],
    standalone: true,
    imports: [
        FormsModule,
        IonContent,
        IonRange,
        IonHeader,
        IonTitle,
        IonToolbar,
        IonButton,
        IonDatetime,
    ],
})
export class SleepinessPage implements OnInit {
    sleepinessValue: number = 1;
    sleepinessTime: string = new Date().toISOString();

    constructor(public sleepService: SleepService) {}

    ngOnInit() {}

    logSleepiness() {
        const sleepinessLog = new StanfordSleepinessData(
            this.sleepinessValue,
            new Date(this.sleepinessTime),
        );

        this.sleepService.logSleepinessData(sleepinessLog);
    }
}
