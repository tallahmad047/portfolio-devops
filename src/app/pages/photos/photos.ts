import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-photos',
  standalone: false,
  templateUrl: './photos.html',
  styleUrl: './photos.scss',
})
export class Photos implements OnInit {
  photos: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getPhotos().subscribe(data => {
      this.photos = data;
    });
  }
}
