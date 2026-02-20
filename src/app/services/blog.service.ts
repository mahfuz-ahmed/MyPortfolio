import { Injectable } from '@angular/core';

export interface BlogPost {
  id: number;
  title: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'Building RESTful APIs with ASP.NET Core',
      description: 'Learn how to create robust and scalable RESTful APIs using ASP.NET Core, including best practices for routing, validation, and error handling.',
      content: `
                <p>Building RESTful APIs with ASP.NET Core is a powerful way to create modern web services. ASP.NET Core provides a robust framework for handling HTTP requests, routing, and data serialization.</p>
                <h3>Why ASP.NET Core?</h3>
                <p>ASP.NET Core is cross-platform, high-performance, and has a great ecosystem. It supports dependency injection out of the box, making your code more maintainable and testable.</p>
                <h3>Key Features</h3>
                <ul>
                    <li><strong>Routing:</strong> Define clear and concise paths for your API endpoints.</li>
                    <li><strong>Validation:</strong> Ensure that incoming data meets your requirements using Data Annotations or FluentValidation.</li>
                    <li><strong>Error Handling:</strong> Implement global exception handling to provide consistent responses to clients.</li>
                </ul>
                <p>In this tutorial, we'll walk through the process of setting up a new project, defining models, and creating controllers to handle CRUD operations.</p>
            `,
      category: 'ASP.NET',
      tags: ['ASP.NET Core', 'Web API', 'REST'],
      date: '2026-02-10',
      readTime: '8 min read',
      image: 'https://placehold.co/600x400/667eea/ffffff?text=ASP.NET+Core'
    },
    {
      id: 2,
      title: 'Advanced C# Features: Records and Pattern Matching',
      description: 'Explore modern C# features including records, pattern matching, and how they can improve your code quality and maintainability.',
      content: `
                <p>Modern C# has introduced a lot of features that make the language more expressive and concise. Records and pattern matching are two of the most significant additions in recent years.</p>
                <h3>Records</h3>
                <p>Records are a reference type that provides built-in functionality for encapsulating data. They are immutable by default and provide value-based equality.</p>
                <pre><code>public record Person(string FirstName, string LastName);</code></pre>
                <h3>Pattern Matching</h3>
                <p>Pattern matching allows you to test expressions against patterns. It's much more powerful than traditional <code>if-else</code> or <code>switch</code> statements.</p>
                <p>We'll explore how these features can be used together to write cleaner and more robust code.</p>
            `,
      category: 'C#',
      tags: ['C#', 'Records', 'Pattern Matching'],
      date: '2026-02-08',
      readTime: '10 min read',
      image: 'https://placehold.co/600x400/764ba2/ffffff?text=C%23+Features'
    },
    {
      id: 3,
      title: 'Optimizing SQL Server Queries for Performance',
      description: 'Deep dive into SQL Server query optimization techniques, indexing strategies, and execution plan analysis for better database performance.',
      content: `
                <p>Performance is a critical aspect of any database-driven application. Slow queries can lead to poor user experience and system instability.</p>
                <h3>Understanding Execution Plans</h3>
                <p>Execution plans show how SQL Server executes a query. Analyzing these plans is the first step in identifying performance bottlenecks.</p>
                <h3>Indexing Strategies</h3>
                <p>Proper indexing can dramatically improve query performance. We'll discuss clustered vs. non-clustered indexes and when to use each.</p>
                <p>Join us as we explore advanced optimization techniques to keep your database running smoothly.</p>
            `,
      category: 'MSSQL',
      tags: ['SQL Server', 'Performance', 'Indexing'],
      date: '2026-02-05',
      readTime: '12 min read',
      image: 'https://placehold.co/600x400/f093fb/ffffff?text=SQL+Server'
    },
    {
      id: 4,
      title: 'Implementing Clean Architecture in .NET Applications',
      description: 'A comprehensive guide to implementing Clean Architecture principles in .NET applications with practical examples and best practices.',
      content: `
                <p>Clean Architecture is a software design philosophy that promotes separation of concerns and independence of frameworks.</p>
                <h3>The Four Layers</h3>
                <ul>
                    <li><strong>Domain:</strong> Contains entities and business logic.</li>
                    <li><strong>Application:</strong> Contains use cases and interfaces.</li>
                    <li><strong>Infrastructure:</strong> Implements interfaces and handles external concerns like databases.</li>
                    <li><strong>Web:</strong> The entry point of the application.</li>
                </ul>
                <p>We'll look at how to structure a .NET solution using these principles for maximum maintainability.</p>
            `,
      category: 'ASP.NET',
      tags: ['Clean Architecture', '.NET', 'Design Patterns'],
      date: '2026-02-01',
      readTime: '15 min read',
      image: 'https://placehold.co/600x400/667eea/ffffff?text=Clean+Architecture'
    },
    {
      id: 5,
      title: 'Entity Framework Core: Advanced Techniques',
      description: 'Master advanced Entity Framework Core techniques including query optimization, change tracking, and complex relationship mapping.',
      content: '<p>Content for Entity Framework Core: Advanced Techniques...</p>',
      category: 'C#',
      tags: ['EF Core', 'ORM', 'Database'],
      date: '2026-01-28',
      readTime: '11 min read',
      image: 'https://placehold.co/600x400/764ba2/ffffff?text=EF+Core'
    },
    {
      id: 6,
      title: 'Database Design Best Practices with MSSQL',
      description: 'Learn essential database design principles, normalization techniques, and best practices for creating efficient SQL Server databases.',
      content: '<p>Content for Database Design Best Practices with MSSQL...</p>',
      category: 'MSSQL',
      tags: ['Database Design', 'Normalization', 'Best Practices'],
      date: '2026-01-25',
      readTime: '9 min read',
      image: 'https://placehold.co/600x400/f093fb/ffffff?text=DB+Design'
    },
    {
      id: 7,
      title: 'Building Modern Web Apps with Angular',
      description: 'Explore modern Angular development techniques including standalone components, signals, and reactive programming patterns.',
      content: '<p>Content for Building Modern Web Apps with Angular...</p>',
      category: 'Angular',
      tags: ['Angular', 'TypeScript', 'Frontend'],
      date: '2026-01-20',
      readTime: '10 min read',
      image: 'https://placehold.co/600x400/667eea/ffffff?text=Angular'
    },
    {
      id: 8,
      title: 'Microservices with ASP.NET Core',
      description: 'Design and implement microservices architecture using ASP.NET Core, including service communication and distributed systems patterns.',
      content: '<p>Content for Microservices with ASP.NET Core...</p>',
      category: 'ASP.NET',
      tags: ['Microservices', 'ASP.NET Core', 'Architecture'],
      date: '2026-01-15',
      readTime: '14 min read',
      image: 'https://placehold.co/600x400/667eea/ffffff?text=Microservices'
    }

  ];

  constructor() { }

  getBlogPosts(): BlogPost[] {
    return this.blogPosts;
  }

  getBlogPostById(id: number): BlogPost | undefined {
    return this.blogPosts.find(post => post.id === id);
  }
}
