import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, ExternalLink, Github, Filter } from 'lucide-angular';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  readonly ExternalLink = ExternalLink;
  readonly Github = Github;
  readonly Filter = Filter;

  selectedCategory = 'All';
  categories = ['All', 'Enterprise', 'HRM', 'Finance', 'Document Management'];

  projects = [
    {
      id: 1,
      title: 'HRM Portal (API & UI)',
      description: 'Comprehensive Human Resource Management system covering employee history, attendance, leave management, payroll processing, company policies, and holiday management.',
      image: 'https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBhcHBsaWNhdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NzA0NzQwNjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      technologies: ['ASP.NET Core Web API', 'Angular 19', 'CQRS', 'Redis', 'JWT', 'EF Core', 'AutoMapper', 'MSSQL', 'NgRx', 'PrimeNG', 'MediatR'],
      category: 'HRM',
      liveUrl: '#',
      githubUrl: 'https://github.com/mahfuz9432',
    },
    {
      id: 2,
      title: 'Financial Management System',
      description: 'Enterprise financial management system built with MVC architecture, featuring comprehensive reporting capabilities using RDLC, JWT authentication, and CQRS pattern following Clean Architecture principles.',
      image: 'https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRlcnByaXNlJTIwc29mdHdhcmUlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzcwNDY4NjgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      technologies: ['ASP.NET MVC', 'Razor View', 'JWT', 'CQRS', 'Clean Architecture', 'EF Core', 'MSSQL', 'RDLC Report'],
      category: 'Finance',
      liveUrl: '#',
      githubUrl: 'https://github.com/mahfuz9432',
    },
    {
      id: 3,
      title: 'File Care - Document Management System',
      description: 'SaaS document management system similar to Google Drive with real-time notifications, multi-user roles, recycle bin, virus scanning, and OCR text extraction for advanced search capabilities.',
      image: 'https://images.unsplash.com/photo-1768987439382-894ea4e2a736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBwbGF0Zm9ybSUyMG1vYmlsZXxlbnwxfHx8fDE3NzA1MzI5NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      technologies: ['Angular', 'ASP.NET Core Web API', 'MSSQL', 'SignalR', 'ClamDemon', 'IronOcr', 'JWT'],
      category: 'Document Management',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: 4,
      title: 'File Approval Tracking System',
      description: 'Modernized legacy WebForms application to ASP.NET Core Web API and Angular, featuring scalable APIs, admin panel, role-based permissions, comprehensive reports, pending tasks management, and interactive dashboards.',
      image: 'https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBhcHBsaWNhdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NzA0NzQwNjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      technologies: ['Angular', 'ASP.NET Core Web API', 'MSSQL', 'EF Core', 'JWT'],
      category: 'Enterprise',
      liveUrl: '#',
      githubUrl: '#',
    },
  ];

  get filteredProjects() {
    return this.selectedCategory === 'All'
      ? this.projects
      : this.projects.filter(p => p.category === this.selectedCategory);
  }

  setCategory(category: string) {
    this.selectedCategory = category;
  }
}
