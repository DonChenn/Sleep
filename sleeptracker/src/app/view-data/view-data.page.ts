import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SleepService } from '../services/sleep.service';
import {
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonList,
    IonItem,
} from '@ionic/angular/standalone';

@Component({
    selector: 'app-view-data',
    templateUrl: './view-data.page.html',
    styleUrls: ['./view-data.page.scss'],
    standalone: true,
    imports: [
        IonContent,
        IonHeader,
        IonTitle,
        IonToolbar,
        CommonModule,
        FormsModule,
        IonList,
        IonItem,
    ],
})
export class ViewDataPage implements OnInit {
    constructor() {}

    ngOnInit() {}

    /* Ionic doesn't allow bindings to static variables, so this getter can be used instead. */
    get allSleepData() {
        return SleepService.AllSleepData;
    }
}
