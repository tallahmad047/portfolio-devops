import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { ProjectCard } from './components/project-card/project-card';
import { SkillBadge } from './components/skill-badge/skill-badge';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Skills } from './pages/skills/skills';
import { Projects } from './pages/projects/projects';
import { Experience } from './pages/experience/experience';
import { Blog } from './pages/blog/blog';
import { Photos } from './pages/photos/photos';
import { Contact } from './pages/contact/contact';

@NgModule({
  declarations: [
    App, Navbar, Footer,
    ProjectCard, SkillBadge,
    Home, About, Skills,
    Projects, Experience,
    Blog, Photos, Contact
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [
    provideHttpClient(withFetch()),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule {}