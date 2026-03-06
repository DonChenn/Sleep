import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonTabBar,
    IonTabs,
    IonLabel,
    IonIcon,
    IonTabButton,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { moon, alarm, analyticsOutline } from 'ionicons/icons';

@Component({
    selector: 'app-tabs',
    templateUrl: './tabs.page.html',
    styleUrls: ['./tabs.page.scss'],
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        IonTabBar,
        IonTabs,
        IonLabel,
        IonIcon,
        IonTabButton,
    ],
})
export class TabsPage implements OnInit {
    constructor() {
        addIcons({ moon, alarm, analyticsOutline });
    }

    ngOnInit() {}
}
