
import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-announcement',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './announcement.page.html',
  styleUrls: ['./announcement.page.scss']
})
export class AnnouncementPage {
  announcements = [
    { title: 'System Maintenance', date: 'Nov 25, 2025', message: 'System offline 1 AM - 3 AM' },
    { title: 'Holiday Notice', date: 'Dec 24, 2025', message: 'Office closed Dec 24-25' }
  ];
}
