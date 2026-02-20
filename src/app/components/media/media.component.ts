import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Video {
    id: number;
    title: string;
    description: string;
    category: string;
    thumbnail: string;
    duration: string;
    date: string;
    videoUrl: string;
}

@Component({
    selector: 'app-media',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './media.component.html',
    styleUrl: './media.component.css'
})
export class MediaComponent {
    selectedCategory: string = 'All';

    categories = ['All', 'Technical', 'Personal Growth', 'Business'];

    videos: Video[] = [
        // {
        //     id: 1,
        //     title: 'Building Scalable Web APIs with ASP.NET Core',
        //     description: 'A comprehensive tutorial on creating production-ready RESTful APIs using ASP.NET Core, covering authentication, validation, and best practices.',
        //     category: 'Technical',
        //     thumbnail: 'https://via.placeholder.com/400x250/667eea/ffffff?text=ASP.NET+API',
        //     duration: '24:15',
        //     date: '2026-02-12',
        //     videoUrl: '#'
        // },
        // {
        //     id: 2,
        //     title: 'My Journey to Full Stack Development',
        //     description: 'Sharing my personal journey from beginner to full stack developer, including challenges faced and lessons learned along the way.',
        //     category: 'Personal Growth',
        //     thumbnail: 'https://via.placeholder.com/400x250/f093fb/ffffff?text=Developer+Journey',
        //     duration: '18:30',
        //     date: '2026-02-08',
        //     videoUrl: '#'
        // },
        // {
        //     id: 3,
        //     title: 'Entrepreneurship in Tech: Building Your First SaaS',
        //     description: 'Insights on starting a SaaS business, from idea validation to MVP development and customer acquisition strategies.',
        //     category: 'Business',
        //     thumbnail: 'https://via.placeholder.com/400x250/4facfe/ffffff?text=SaaS+Business',
        //     duration: '32:45',
        //     date: '2026-02-05',
        //     videoUrl: '#'
        // },
        // {
        //     id: 4,
        //     title: 'Advanced SQL Server Performance Tuning',
        //     description: 'Deep dive into SQL Server optimization techniques, including indexing strategies, query optimization, and execution plan analysis.',
        //     category: 'Technical',
        //     thumbnail: 'https://via.placeholder.com/400x250/667eea/ffffff?text=SQL+Performance',
        //     duration: '28:20',
        //     date: '2026-02-01',
        //     videoUrl: '#'
        // },
        // {
        //     id: 5,
        //     title: 'Overcoming Imposter Syndrome in Tech',
        //     description: 'Practical strategies for dealing with imposter syndrome and building confidence as a software developer.',
        //     category: 'Personal Growth',
        //     thumbnail: 'https://via.placeholder.com/400x250/f093fb/ffffff?text=Imposter+Syndrome',
        //     duration: '15:40',
        //     date: '2026-01-28',
        //     videoUrl: '#'
        // },
        // {
        //     id: 6,
        //     title: 'Microservices Architecture: From Monolith to Services',
        //     description: 'Learn how to break down a monolithic application into microservices using .NET and Docker, with real-world examples.',
        //     category: 'Technical',
        //     thumbnail: 'https://via.placeholder.com/400x250/667eea/ffffff?text=Microservices',
        //     duration: '35:10',
        //     date: '2026-01-25',
        //     videoUrl: '#'
        // },
        // {
        //     id: 7,
        //     title: 'Building a Profitable Tech Consulting Business',
        //     description: 'How to start and grow a successful tech consulting business, including pricing strategies and client acquisition.',
        //     category: 'Business',
        //     thumbnail: 'https://via.placeholder.com/400x250/4facfe/ffffff?text=Consulting',
        //     duration: '26:55',
        //     date: '2026-01-20',
        //     videoUrl: '#'
        // },
        // {
        //     id: 8,
        //     title: 'Time Management for Developers',
        //     description: 'Effective time management techniques specifically tailored for software developers to boost productivity and maintain work-life balance.',
        //     category: 'Personal Growth',
        //     thumbnail: 'https://via.placeholder.com/400x250/f093fb/ffffff?text=Time+Management',
        //     duration: '20:15',
        //     date: '2026-01-15',
        //     videoUrl: '#'
        // },
        // {
        //     id: 9,
        //     title: 'Clean Code Principles in C#',
        //     description: 'Practical examples of writing clean, maintainable C# code following SOLID principles and best practices.',
        //     category: 'Technical',
        //     thumbnail: 'https://via.placeholder.com/400x250/667eea/ffffff?text=Clean+Code',
        //     duration: '22:30',
        //     date: '2026-01-10',
        //     videoUrl: '#'
        // }
    ];

    get filteredVideos(): Video[] {
        if (this.selectedCategory === 'All') {
            return this.videos;
        }
        return this.videos.filter(video => video.category === this.selectedCategory);
    }

    selectCategory(category: string): void {
        this.selectedCategory = category;
    }
}
