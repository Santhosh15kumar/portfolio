import { Component } from '@angular/core';
import { ProjectCard } from './project-card';
import { SiteHeader } from './site-header';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, ProjectCard],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly email = 'santosanthosh1501@gmail.com';
  protected readonly currentYear = new Date().getFullYear();

  protected readonly strengths = [
    {
      title: 'Team Collaboration',
      description: 'Work closely with fellow developers, share context and contribute toward agreed team goals.',
    },
    {
      title: 'Task Coordination',
      description: 'Coordinate development tasks and keep work aligned as features move forward.',
    },
    {
      title: 'Code Review & Quality',
      description: 'Participate in code reviews and apply feedback to support clear, maintainable implementations.',
    },
    {
      title: 'Ownership & Accountability',
      description: 'Take ownership of assigned features and stay accountable through implementation and delivery.',
    },
    {
      title: 'Problem Solving & Initiative',
      description: 'Work through implementation challenges and take initiative to clarify practical next steps.',
    },
  ];

  protected readonly skills = [
    { group: 'Frontend', items: ['Angular', 'TypeScript', 'RxJS', 'HTML', 'SCSS'] },
    { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
    { group: 'Databases', items: ['MySQL', 'Cloudflare D1'] },
    { group: 'Cloud & deployment', items: ['Cloudflare Workers', 'Firebase Hosting', 'Docker'] },
    { group: 'Version control', items: ['Git'] },
    { group: 'Authentication', items: ['Firebase Authentication'] },
  ];

  protected readonly projects = [
    {
      number: '01',
      name: 'FlowBoard',
      category: 'Full-stack project management',
      description: 'A collaborative workspace for organizing projects, assigning work and keeping every update in context.',
      technologies: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'MySQL', 'Docker', 'Cloudflare Workers', 'D1', 'Firebase Auth'],
      features: ['Email verification and authentication', 'Projects, tasks and member management', 'Assignment, filters and pagination', 'Comments, activity tracking and dashboard'],
      github: 'https://github.com/Santhosh15kumar/flowboard-project-management',
      demo: 'https://flowboard-frontend.vasanthamanisanthoshkumar15.workers.dev',
      architecture: true,
      tone: 'mint',
    },
    {
      number: '02',
      name: 'CRM Dashboard',
      category: 'Customer relationship management',
      description: 'A focused dashboard for tracking customer records with a straightforward, browser-based workflow.',
      technologies: ['Angular', 'TypeScript', 'HTML', 'SCSS', 'localStorage'],
      features: ['CRM overview dashboard', 'Create, read, update and delete records', 'Browser localStorage persistence'],
      github: 'https://github.com/Santhosh15kumar/crm-dashboard',
      demo: 'https://crm-dashboard-luht.onrender.com',
      architecture: false,
      tone: 'lavender',
    },
  ];
}
