import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserInputFormComponent } from './user-input-form/user-input-form.component';
import { InvestmentResultComponent } from './investment-result/investment-result.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [HeaderComponent, UserInputFormComponent, InvestmentResultComponent],
})
export class AppComponent {}
