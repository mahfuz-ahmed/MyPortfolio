import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

interface NavLink {
    label: string;
    id?: string;
    route?: string;
    isRoute: boolean;
}

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.css'
})
export class NavbarComponent {
    isScrolled = false;
    activeSection = 'about';
    currentRoute = '/';

    navLinks: NavLink[] = [
        { label: 'About', id: 'about', isRoute: false },
        { label: 'Skills', id: 'skills', isRoute: false },
        { label: 'Projects', id: 'projects', isRoute: false },
        { label: 'Experience', id: 'experience', isRoute: false },
        { label: 'Contact', id: 'contact', isRoute: false },
        { label: 'Blog', route: '/blog', isRoute: true },
        { label: 'Media', route: '/media', isRoute: true },
    ];

    constructor(private router: Router) {
        // Track current route
        this.router.events.pipe(
            filter(event => event instanceof NavigationEnd)
        ).subscribe((event: any) => {
            this.currentRoute = event.url;
        });
    }

    @HostListener('window:scroll', [])
    onWindowScroll() {
        this.isScrolled = window.scrollY > 20;

        // Only track scroll sections on home page
        if (this.currentRoute === '/') {
            for (const link of this.navLinks) {
                if (!link.isRoute && link.id) {
                    const element = document.getElementById(link.id);
                    if (element) {
                        const rect = element.getBoundingClientRect();
                        if (rect.top >= 0 && rect.top <= 300) {
                            this.activeSection = link.id;
                            break;
                        }
                    }
                }
            }
        }
    }

    handleNavClick(link: NavLink) {
        if (link.isRoute && link.route) {
            // Navigate to route
            this.router.navigate([link.route]);
        } else if (link.id) {
            // Scroll to section (only works on home page)
            if (this.currentRoute !== '/') {
                // Navigate to home first, then scroll
                this.router.navigate(['/']).then(() => {
                    setTimeout(() => {
                        this.scrollTo(link.id!);
                    }, 100);
                });
            } else {
                this.scrollTo(link.id);
            }
        }
    }

    scrollTo(id: string) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        this.activeSection = id;
    }

    isActive(link: NavLink): boolean {
        if (link.isRoute && link.route) {
            return this.currentRoute === link.route;
        } else if (link.id) {
            return this.activeSection === link.id && this.currentRoute === '/';
        }
        return false;
    }
}
