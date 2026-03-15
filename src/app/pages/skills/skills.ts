import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills implements OnInit {
  skills: any[] = [];
  categories: string[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getSkills().subscribe(data => {
      this.skills = data;
      this.categories = [...new Set(data.map((s: any) => s.category))];
    });
  }

  getSkillsByCategory(cat: string) {
    return this.skills.filter(s => s.category === cat);
  }
}