import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  readonly storyParagraphs = [
    {
      title: 'Built on Craft & Engineering Rigor',
      text: 'Webify & Co was founded with a single obsession: exceptional digital craft. We saw countless businesses struggling with slow, outdated websites and disconnected online presence that failed to convert visitors into customers.',
    },
    {
      title: 'Our Mission: Build. Brand. Grow.',
      text: 'We built the digital studio we wished existed: zero fluff, rapid execution, transparent pricing, and uncompromising quality. From custom web applications to delivering over 50+ successful launches worldwide, our dedication has never wavered — we build websites that truly grow businesses.',
    },
  ];

  readonly milestones = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '100%', label: 'Commitment to Quality' },
    { value: '24/7', label: 'Dedicated Communication' },
    { value: '14 Days', label: 'Average Delivery' },
  ];
}
