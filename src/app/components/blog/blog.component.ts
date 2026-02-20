import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BlogService, BlogPost } from '../../services/blog.service';

@Component({
    selector: 'app-blog',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './blog.component.html',
    styleUrl: './blog.component.css'
})
export class BlogComponent implements OnInit {
    selectedCategory: string = 'All';
    categories = ['All', 'C#', 'ASP.NET', 'MSSQL', 'Angular', 'Web Development'];
    blogPosts: BlogPost[] = [];

    constructor(private blogService: BlogService) { }

    ngOnInit(): void {
        this.blogPosts = this.blogService.getBlogPosts();
    }

    get filteredPosts(): BlogPost[] {
        if (this.selectedCategory === 'All') {
            return this.blogPosts;
        }
        return this.blogPosts.filter(post => post.category === this.selectedCategory);
    }

    selectCategory(category: string): void {
        this.selectedCategory = category;
    }
}
