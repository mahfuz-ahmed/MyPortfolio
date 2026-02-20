import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Briefcase, GraduationCap, Award, Rocket } from 'lucide-angular';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.css'
})
export class TimelineComponent {
  readonly Briefcase = Briefcase;
  readonly GraduationCap = GraduationCap;
  readonly Award = Award;
  readonly Rocket = Rocket;

  timelineEvents = [
    {
      year: "2025 - Present",
      title: "Software Engineer",
      company: "Rapid ERP LLC (Remote)",
      location: "Deira, Dubai, United Arab Emirates",
      type: "work",
      icon: Briefcase,
      description: "Developing ERP system using ASP.NET Core Web API and SQL Server following Microservices and CQRS (Wolverine) architecture.",
      achievements: [
        "Implemented optimized Entity Framework Core queries for scalable high performance",
        "Maintained enterprise-grade code quality using SonarQube",
        "Implemented JWT-based authentication and security standards",
      ],
    },
    {
      year: "2022 - 2025",
      title: "Software Engineer",
      company: "Alhiyal Automation Ltd. (On Site)",
      location: "Dhaka, Bangladesh",
      type: "work",
      icon: Briefcase,
      description: "Developed multiple enterprise applications including document management systems and file approval tracking systems.",
      achievements: [
        "Built File Care: Document management system (Angular, ASP.NET Core Web API, MSSQL)",
        "Implemented SignalR Hub for real-time notifications and updates",
        "Integrated ClamDemon for secure file uploads and IronOcr for text extraction",
        "Upgraded WebForms system to ASP.NET Core Web API and Angular",
        "Developed scalable APIs, admin panel, roles, permissions, and dashboards",
      ],
    },
    {
      year: "2022",
      title: "Web Application Development Using ASP.NET",
      company: "BASIS Institute of Technology & Management (BITM)",
      location: "Dhaka, Bangladesh",
      type: "achievement",
      icon: Award,
      description: "Completed professional training in ASP.NET web application development.",
      achievements: [],
    },
    {
      year: "2017 - 2021",
      title: "B.Sc in Computer Science and Engineering",
      company: "Daffodil International University",
      location: "Dhaka, Bangladesh",
      type: "education",
      icon: GraduationCap,
      description: "Graduated with a Bachelor's degree in Computer Science and Engineering.",
      achievements: [
        "Solved 100+ problems on Beecrowd Online Judge",
        "Strong foundation in algorithms and problem-solving",
      ],
    },
  ];
}
