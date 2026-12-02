import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-optimized-image',
  imports: [NgOptimizedImage],
  template: `<img ngSrc="/hero.jpg" width="800" height="450" priority alt="Hero banner" />`,
})
export class OptimizedImage {}
