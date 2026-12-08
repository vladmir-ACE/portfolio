import { Component } from '@angular/core';
import { HeaderComponent } from '../../sections/header/header.component';
import { HeroComponent } from '../../sections/hero/hero.component';
import { ExperienceComponent } from '../../sections/experience/experience.component';
import { ProjectsComponent } from '../../sections/projects/projects.component';
import { SkillsComponent } from '../../sections/skills/skills.component';
import { AboutComponent } from '../../sections/about/about.component';
import { ContactComponent } from '../../sections/contact/contact.component';

@Component({
  selector: 'vlad-app-landing',
  imports: [HeaderComponent, HeroComponent, ExperienceComponent, ProjectsComponent, SkillsComponent, AboutComponent, ContactComponent],
  template: `
    <vlad-header />
    <main id="top">
      <vlad-hero />
      <vlad-experience />
      <vlad-projects />
      <vlad-skills />
      <vlad-about />
      <vlad-contact />
    </main>
  `,
})
export class LandingComponent {}
