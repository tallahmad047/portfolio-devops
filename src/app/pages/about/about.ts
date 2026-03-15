import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  certifications = [
    'AWS Certified Solutions Architect',
    'Certified Kubernetes Administrator (CKA)',
    'HashiCorp Terraform Associate'
  ];
}
