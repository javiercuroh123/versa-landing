import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { serviceTabs } from '../../../shared/versa-content';

@Component({
  selector: 'app-services-page',
  imports: [RouterLink, MatTabsModule, MatIconModule],
  templateUrl: './services-page.html',
  styleUrl: './services-page.css',
})
export class ServicesPage {
  protected readonly serviceTabs = serviceTabs;
}
