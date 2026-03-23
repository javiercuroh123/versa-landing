import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { industries } from '../../../shared/versa-content';

@Component({
  selector: 'app-industries-page',
  imports: [MatIconModule],
  templateUrl: './industries-page.html',
  styleUrl: './industries-page.css',
})
export class IndustriesPage {
  protected readonly industries = industries;
}
