import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-staff',
  templateUrl: './staff.page.html',
  styleUrls: ['./staff.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule]
})
export class StaffPage {

  searchText = '';
  selectedDept = 'all';

  staffList = [
    {
      name: 'Maria Santos',
      position: 'HR Manager',
      department: 'hr',
      photo: 'https://i.pravatar.cc/150?img=45',
      status: 'online'
    },
    {
      name: 'John Rivera',
      position: 'Operations Supervisor',
      department: 'ops',
      photo: 'https://i.pravatar.cc/150?img=51',
      status: 'offline'
    },
    {
      name: 'Anne Flores',
      position: 'Admin Assistant',
      department: 'admin',
      photo: 'https://i.pravatar.cc/150?img=32',
      status: 'online'
    },
    {
      name: 'Mark Torres',
      position: 'Field Operator',
      department: 'ops',
      photo: 'https://i.pravatar.cc/150?img=12',
      status: 'offline'
    }
  ];

  filteredStaff() {
    return this.staffList.filter(staff => {

      const matchName =
        staff.name.toLowerCase().includes(this.searchText.toLowerCase());

      const matchDept =
        this.selectedDept === 'all' || staff.department === this.selectedDept;

      return matchName && matchDept;
    });
  }

}
