import { Component, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentCalculatorService } from '../investment-calculator.service';
import { InvestmentFormData } from '../data/investment-form.model';

@Component({
  selector: 'app-user-input-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input-form.component.html',
  styleUrl: './user-input-form.component.css',
})
export class UserInputFormComponent {
  private investmentCalculatorService = inject(InvestmentCalculatorService);

  initialInvestment = signal('0');
  annualInvestment = signal('0');
  expectedReturn = signal('5');
  duration = signal('10');

  onSubmit() {
    this.investmentCalculatorService.calculateInvestmentResults({
      initialInvestment: +this.initialInvestment(),
      annualInvestment: +this.annualInvestment(),
      expectedReturn: +this.expectedReturn(),
      duration: +this.duration(),
    });

    this.initialInvestment.set('0');
    this.annualInvestment.set('0');
    this.expectedReturn.set('5');
    this.duration.set('10');
  }
}
