import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DataService {
  private base = '/assets/data';

  constructor(private http: HttpClient) {}

  getProjects(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/projects.json`);
  }
  getSkills(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/skills.json`);
  }
  getExperience(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/experience.json`);
  }
  getBlogPosts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/blog.json`);
  }
  getPhotos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/photos.json`);
  }
}