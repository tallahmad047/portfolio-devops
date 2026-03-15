import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skill-badge',
  standalone: false,
  templateUrl: './skill-badge.html',
  styleUrl: './skill-badge.scss',
})
export class SkillBadge {
  @Input() skill: any;
}
