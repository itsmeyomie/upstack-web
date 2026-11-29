import { Component, inject, OnInit } from '@angular/core';
import { HeroComponent } from '../components/hero.component';
import { ServicesComponent } from '../components/services.component';
import { AboutComponent } from '../components/about.component';
import { WhyUsComponent } from '../components/why-us.component';
import { ClientsComponent } from '../components/clients.component';
import { ContactComponent } from '../components/contact.component';
import { LaunchComponent } from '../components/launch.component';
import { COMPANY } from '../shared/site-data';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    ServicesComponent,
    AboutComponent,
    WhyUsComponent,
    ClientsComponent,
    LaunchComponent,
    ContactComponent,
  ],
  template: `
    <app-hero />
    <app-services />
    <app-about />
    <app-why-us />
    <app-clients />
    <app-launch />
    <app-contact />
  `,
})
export class HomeComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Upstack Limited — Innovative Technology Solutions',
      description: `${COMPANY.tagline} End-to-end IT, AI, cloud and software solutions from ${COMPANY.location}.`,
      path: '/',
    });
  }
}
