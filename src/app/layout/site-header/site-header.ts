import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, MatButtonModule],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {}
