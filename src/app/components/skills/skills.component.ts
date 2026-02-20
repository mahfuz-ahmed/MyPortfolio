import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Code2, Database, Cloud, Layers, GitBranch } from 'lucide-angular';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {

  readonly Code2 = Code2;
  readonly Database = Database;
  readonly Cloud = Cloud;
  readonly Layers = Layers;
  readonly GitBranch = GitBranch;

  skillCategories = [

    // 🔹 Programming Languages
    {
      title: 'Programming Languages',
      icon: Code2,
      color: 'blue',
      skills: [
        { name: 'C#', level: 95 },
        { name: 'JavaScript', level: 92 },
        { name: 'TypeScript', level: 95 },
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
      ],
    },

    // 🔹 Frameworks & Libraries
    {
      title: 'Frameworks & Libraries',
      icon: Layers,
      color: 'purple',
      skills: [
        { name: 'ASP.NET Core Web API', level: 95 },
        { name: 'WebForms', level: 85 },
        { name: 'Angular 16+', level: 95 },
        { name: 'Bootstrap', level: 88 },
        { name: 'PrimeNG', level: 90 },
      ],
    },

    // 🔹 Database & ORM
    {
      title: 'Database & ORM',
      icon: Database,
      color: 'green',
      skills: [
        { name: 'MSSQL', level: 92 },
        { name: 'Entity Framework Core', level: 90 },
        { name: 'Stored Procedures', level: 90 },
        { name: 'Indexing & Joining', level: 85 },
        { name: 'Redis Caching', level: 80 },
      ],
    },

    // 🔹 Architecture & Design
    {
      title: 'Architecture & Design',
      icon: GitBranch,
      color: 'indigo',
      skills: [
        { name: 'SDLC', level: 90 },
        { name: 'OOP, OOD & SOLID', level: 95 },
        { name: 'Clean Architecture', level: 90 },
        { name: 'Microservices', level: 88 },
        { name: 'CQRS', level: 85 },
      ],
    },

    // 🔹 Cloud, DevOps & Tools
    {
      title: 'Cloud, DevOps & Tools',
      icon: Cloud,
      color: 'orange',
      skills: [
        { name: 'Git', level: 92 },
        { name: 'Azure', level: 88 },
        { name: 'SignalR', level: 85 },
        { name: 'Unit Testing', level: 85 },
        { name: 'RDLC Reporting', level: 80 },
      ],
    },

  ];

  additionalTech = [
    'JWT',
    'OAuth',
    'Angular Lifecycle',
    'REST APIs',
    'SonarQube',
    'Wolverine',
    'MediatR',
    'AutoMapper',
    'NgRx',
    'RxJS',
    'Agile'
  ];
}
