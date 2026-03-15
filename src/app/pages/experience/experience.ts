import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-experience',
  standalone: false,
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class Experience implements OnInit {
  experiences: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getExperience().subscribe(data => {
      this.experiences = data;
    });
  }
}