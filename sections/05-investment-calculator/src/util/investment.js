// Розрахунок інвестицій по роках зі щорічним внеском
export function calculateInvestmentResults({ initialInvestment, annualInvestment, expectedReturn, duration }) {
  const annualData = [];
  let investmentValue = initialInvestment;
  for (let i = 0; i < duration; i++) {
    const interestEarnedInYear = investmentValue * (expectedReturn / 100);
    investmentValue += interestEarnedInYear + annualInvestment;
    annualData.push({ year: i + 1, interest: interestEarnedInYear, valueEndOfYear: investmentValue, annualInvestment });
  }
  return annualData;
}

export const formatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency', currency: 'UAH', minimumFractionDigits: 0, maximumFractionDigits: 0,
});
