"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/utils";

interface MortgageCalculatorProps {
  price: number;
}

export function MortgageCalculator({ price }: MortgageCalculatorProps) {
  const [downPayment, setDownPayment] = useState(Math.round(price * 0.2));
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const loanAmount = price - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const numPayments = loanTerm * 12;

  const monthlyPayment =
    monthlyRate > 0
      ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
        (Math.pow(1 + monthlyRate, numPayments) - 1)
      : loanAmount / numPayments;

  return (
    <div className="rounded-sm border border-neutral-200 bg-white p-6">
      <div className="flex items-center gap-2">
        <Calculator className="h-5 w-5 text-gold-500" />
        <h3 className="font-serif text-xl font-semibold text-charcoal-900">
          Mortgage Calculator
        </h3>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <Label htmlFor="home-price">Home Price</Label>
          <Input
            id="home-price"
            type="number"
            value={price}
            readOnly
            className="mt-1.5 bg-neutral-50"
          />
        </div>
        <div>
          <Label htmlFor="down-payment">Down Payment</Label>
          <Input
            id="down-payment"
            type="number"
            value={downPayment}
            onChange={(e) => setDownPayment(Number(e.target.value))}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="interest-rate">Interest Rate (%)</Label>
          <Input
            id="interest-rate"
            type="number"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="loan-term">Loan Term (years)</Label>
          <Input
            id="loan-term"
            type="number"
            value={loanTerm}
            onChange={(e) => setLoanTerm(Number(e.target.value))}
            className="mt-1.5"
          />
        </div>
      </div>

      <div className="mt-6 rounded-sm bg-neutral-50 p-4 text-center">
        <p className="text-sm text-charcoal-600">Estimated Monthly Payment</p>
        <p className="mt-1 font-serif text-3xl font-semibold text-charcoal-900">
          {formatPrice(Math.round(monthlyPayment))}
        </p>
        <p className="mt-2 text-xs text-neutral-400">
          Principal & interest only. Taxes and insurance not included.
        </p>
      </div>
    </div>
  );
}
