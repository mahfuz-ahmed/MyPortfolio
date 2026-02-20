import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Target, Lightbulb, TrendingUp, CheckCircle2 } from 'lucide-angular';

@Component({
  selector: 'app-case-study',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './case-study.component.html',
  styleUrl: './case-study.component.css'
})
export class CaseStudyComponent {
  readonly Target = Target;
  readonly Lightbulb = Lightbulb;
  readonly TrendingUp = TrendingUp;
  readonly CheckCircle2 = CheckCircle2;

  results = [
    { metric: '35%', label: 'Cost Reduction', icon: CheckCircle2 },
    { metric: '50%', label: 'Efficiency Increase', icon: CheckCircle2 },
    { metric: '98%', label: 'User Satisfaction', icon: CheckCircle2 },
    { metric: '2.5x', label: 'ROI in First Year', icon: CheckCircle2 },
  ];
}
