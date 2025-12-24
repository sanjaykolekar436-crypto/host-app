import { Component } from '@angular/core';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent {
  employees = [
    { id: 1, name: 'Alice Johnson', position: 'Developer', email: 'alice.johnson@example.com' },
    { id: 2, name: 'Bob Smith', position: 'Designer', email: 'bob.smith@example.com' },
    { id: 3, name: 'Carol Lee', position: 'Product Manager', email: 'carol.lee@example.com' },
    { id: 4, name: 'David Kim', position: 'QA Engineer', email: 'david.kim@example.com' }
  ];

  trackById(index: number, item: any) {
    return item.id;
  }

}

