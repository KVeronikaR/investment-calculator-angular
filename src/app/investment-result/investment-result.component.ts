import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { InterestResult } from '../data/interest-result.model';
import { InvestmentCalculatorService } from '../investment-calculator.service';

@Component({
  selector: 'app-investment-result',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './investment-result.component.html',
  styleUrl: './investment-result.component.css',
})
export class InvestmentResultComponent {
  private investmentCalculatorService = inject(InvestmentCalculatorService);

  results = this.investmentCalculatorService.getResultsData();
}
