import { Component, input } from '@angular/core';

export interface PortfolioProject {
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  github: string;
  demo: string;
  architecture: boolean;
  tone: string;
}

@Component({
  selector: 'app-project-card',
  standalone: true,
  template: `
    <article class="project-card" [class]="'project-card ' + project().tone">
      <div class="project-topline"><span class="project-index">{{ project().number }}</span><span class="project-category">{{ project().category }}</span></div>
      <div class="project-heading"><h3>{{ project().name }}</h3><span class="project-orbit" aria-hidden="true">↗</span></div>
      <p class="project-description">{{ project().description }}</p>
      <div class="project-architecture" [class.is-hidden]="!project().architecture">
        <div class="architecture-label"><span class="status-dot"></span> Two deployment architectures</div>
        <div class="architecture-grid">
          <div><span>LOCAL DEVELOPMENT</span><p>Express.js API <i>→</i> MySQL</p><small>Docker · local environment</small></div>
          <div><span>PRODUCTION</span><p>Cloudflare Workers <i>→</i> D1</p><small>Firebase Authentication</small></div>
        </div>
      </div>
      <div class="project-details">
        <div class="detail-group"><h4>What it does</h4><ul>@for (feature of project().features; track feature) { <li>{{ feature }}</li> }</ul></div>
        <div class="detail-group"><h4>Built with</h4><div class="tech-list">@for (technology of project().technologies; track technology) { <span>{{ technology }}</span> }</div></div>
      </div>
      <div class="project-links">
        <a [href]="project().github" target="_blank" rel="noopener noreferrer">View source <span aria-hidden="true">↗</span></a>
        <a [href]="project().demo" target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  `,
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  readonly project = input.required<PortfolioProject>();
}
