import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { projects, resources } from '../../../shared/versa-content';

@Component({
  selector: 'app-what-we-do-page',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './what-we-do-page.html',
  styleUrl: './what-we-do-page.css',
})
export class WhatWeDoPage {
  protected readonly projects = projects;
  protected readonly resources = resources;
}
