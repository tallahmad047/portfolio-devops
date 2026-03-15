import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects implements OnInit {
  projects: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getProjects().subscribe(data => {
      this.projects = data;
    });
  }
}