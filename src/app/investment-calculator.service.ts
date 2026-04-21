import { Injectable, signal } from '@angular/core';
import { InvestmentFormData } from './data/investment-form.model';
import { InterestResult } from './data/interest-result.model';

@Injectable({
  providedIn: 'root',
})
export class InvestmentCalculatorService {
  private resultData = signal<InterestResult[]>([]);
  constructor() {}

  getResultsData() {
    return this.resultData.asReadonly();
  }

  calculateInvestmentResults(data: InvestmentFormData) {
    const { initialInvestment, annualInvestment, expectedReturn, duration } =
      data;
    const annualData = [];
    let investmentValue = initialInvestment;

    for (let i = 0; i < duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (expectedReturn / 100);
      investmentValue += interestEarnedInYear + annualInvestment;
      const totalInterest =
        investmentValue - annualInvestment * year - initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: initialInvestment + annualInvestment * year,
      });
    }

    this.resultData.set(annualData);
  }
}
