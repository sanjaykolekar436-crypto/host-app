import { Component } from '@angular/core';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent {
  tasks = [
    { id: 1, title: 'Design landing page', assignee: 'Alice Johnson', dueDate: '2026-01-10', status: 'In Progress' },
    { id: 2, title: 'Implement auth', assignee: 'Bob Smith', dueDate: '2026-01-20', status: 'Pending' },
    { id: 3, title: 'API integration', assignee: 'Carol Lee', dueDate: '2026-01-15', status: 'In Progress' },
    { id: 4, title: 'Write tests', assignee: 'David Kim', dueDate: '2026-01-25', status: 'Pending' }
  ];

  trackById(index: number, item: any) {
    return item.id;
  }

}
