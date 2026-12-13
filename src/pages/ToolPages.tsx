import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  Calculator,
  Info,
  AlertTriangle,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  LayoutGrid,
  RefreshCw,
  BookOpen,
  Plus,
  Minus,
} from 'lucide-react';
import { PageRoute } from '../types';
import { CALCULATORS, TERMINAL_INSTRUMENTS, TERMINAL_NEWS, TERMINAL_NOTE } from '../data/tools';
import { PageHeader } from './LearnPages';

const rand = (n: number, dp = 2) =>
  n.toLocaleString('en-ZA', { minimumFractionDigits: dp, maximumFractionDigits: dp });

const money = (n: number) => {
  if (!isFinite(n)) return 'Not calculable';
  const abs = Math.abs(n);
  if (abs >= 1_000_000_000) return `R${rand(n / 1_000_000_000, 2)}bn`;
  if (abs >= 1_000_000) return `R${rand(n / 1_000_000, 2)}m`;
  if (abs >= 1000) return `R${Math.round(n).toLocaleString('en-ZA')}`;
  return `R${rand(n)}`;
};

/* ================================================================== */
/* CALCULATORS PAGE                                                    */
/* ================================================================== */
const GROUPS = ['Money basics', 'Investing', 'Valuation', 'Income', 'Risk', 'Retirement', 'Property', 'Tax', 'Portfolio'] as const;

/** Exported so the smoke test can exercise every calculator with its defaults. */
export const computeCalculator = (id: string, v: Record<string, number>) => {
  const safe = (x: number) => (isFinite(x) && !isNaN(x) ? x : 0);
  switch (id) {
    case 'budget': {
      const surplus = v.income - v.expenses;
      return {
        primary: money(surplus),
        status: surplus >= 0 ? 'ok' : 'bad',
        lines: [
          `Net income: ${money(v.income)}`,
          `Total expenses: ${money(v.expenses)}`,
          `Surplus = ${money(v.income)} - ${money(v.expenses)} = ${money(surplus)}`,
          surplus >= 0
            ? `You could direct up to ${money(surplus)} per month toward goals. Only money you do not need this month should be considered for investing.`
            : `You are running a monthly deficit of ${money(Math.abs(surplus))}. Investing while running a deficit is not sustainable. Address the gap first.`,
        ],
      };
    }
    case 'emergency-fund': {
      if (v.monthly <= 0) return { primary: 'Enter your expenses', status: 'warn', lines: ['Monthly expenses must be greater than zero.'] };
      const months = v.savings / v.monthly;
      const targetAmount = v.monthly * v.target;
      return {
        primary: `${months.toFixed(1)} months`,
        status: months >= v.target ? 'ok' : 'warn',
        lines: [
          `Accessible savings: ${money(v.savings)}`,
          `Essential monthly expenses: ${money(v.monthly)}`,
          `Months covered = ${money(v.savings)} / ${money(v.monthly)} = ${months.toFixed(1)} months`,
          `To reach your target of ${v.target} months you would need about ${money(targetAmount)} in accessible savings.`,
          months < 1
            ? 'Less than one month of cover means a single emergency could force you into debt or into selling investments at a bad time.'
            : 'Money needed for emergencies should stay accessible. It should not be invested in pursuit of higher returns.',
        ],
      };
    }
    case 'net-worth': {
      const nw = v.assets - v.liabilities;
      return {
        primary: money(nw),
        status: nw >= 0 ? 'ok' : 'warn',
        lines: [
          `Total assets: ${money(v.assets)}`,
          `Total liabilities: ${money(v.liabilities)}`,
          `Net worth = ${money(v.assets)} - ${money(v.liabilities)} = ${money(nw)}`,
          nw < 0
            ? 'A negative net worth is common for people with a bond or a study loan. Track the direction over years rather than the level today.'
            : 'Track this number over years. The direction matters more than the level on any single day.',
        ],
      };
    }
    case 'compound': {
      const r = v.rate / 100 / 12;
      const n = v.years * 12;
      const fv = safe(v.lump * Math.pow(1 + r, n) + (r === 0 ? v.monthly * n : v.monthly * ((Math.pow(1 + r, n) - 1) / r)));
      const contributed = v.lump + v.monthly * n;
      const growth = fv - contributed;
      const zeroCase = (() => {
        const z = 0;
        const f = v.lump * Math.pow(1 + z, n) + v.monthly * n;
        return f;
      })();
      return {
        primary: money(fv),
        status: growth >= 0 ? 'ok' : 'bad',
        lines: [
          `Monthly rate = ${v.rate}% / 12 = ${(v.rate / 12).toFixed(4)}%`,
          `Number of months = ${v.years} x 12 = ${n}`,
          `Total you contribute = ${money(v.lump)} + (${money(v.monthly)} x ${n}) = ${money(contributed)}`,
          v.rate === 0
            ? `At a 0% return your money only grows to ${money(zeroCase)}, which is exactly what you put in.`
            : `Assumed growth = ${money(fv)} - ${money(contributed)} = ${money(growth)}`,
          `Change the rate to 0% and note the difference. The part you control is the contribution, not the return.`,
          'This is an illustration using a constant assumed rate. Real returns arrive unevenly and are never guaranteed.',
        ],
      };
    }
    case 'investment-growth': {
      if (v.buyPrice <= 0) return { primary: 'Enter a purchase price', status: 'warn', lines: ['Purchase price must be greater than zero.'] };
      const shares = v.amount / v.buyPrice;
      const value = shares * v.nowPrice;
      const gain = value - v.amount - v.fees;
      const pct = v.amount > 0 ? (gain / v.amount) * 100 : 0;
      return {
        primary: money(value),
        status: gain >= 0 ? 'ok' : 'bad',
        lines: [
          `Shares purchased = ${money(v.amount)} / ${money(v.buyPrice)} = ${shares.toLocaleString('en-ZA', { maximumFractionDigits: 0 })}`,
          `Current value = ${shares.toLocaleString('en-ZA', { maximumFractionDigits: 0 })} x ${money(v.nowPrice)} = ${money(value)}`,
          `Paper gain or loss = ${money(value)} - ${money(v.amount)} - ${money(v.fees)} = ${money(gain)} (${pct.toFixed(1)}%)`,
          v.nowPrice === v.buyPrice
            ? 'The price has not moved. If no dividend was paid, your return is zero before inflation, and negative after it. Holding for a long time did not make you richer.'
            : gain > 0
            ? 'This is a paper gain. It becomes cash only if you sell, and only if someone will buy at that price. Fees and tax reduce it further.'
            : 'This is a paper loss. To recover to your original amount the price must rise, and the required percentage grows sharply as losses deepen.',
        ],
      };
    }
    case 'loss-recovery': {
      if (v.loss >= 100) return { primary: 'Total loss', status: 'bad', lines: ['A 100% loss leaves nothing to recover. This is possible with shares.'] };
      const remaining = v.amount * (1 - v.loss / 100);
      const required = (100 / (100 - v.loss) - 1) * 100;
      return {
        primary: `+${required.toFixed(2)}%`,
        status: 'bad',
        lines: [
          `After a ${v.loss}% decline, ${money(v.amount)} becomes ${money(remaining)}.`,
          `Required gain = (100 / (100 - ${v.loss}) - 1) x 100 = ${required.toFixed(2)}%`,
          `In rands, that means ${money(remaining)} must grow back to ${money(v.amount)}.`,
          'A 50% loss needs a 100% gain. A 75% loss needs a 300% gain. A 90% loss needs a 900% gain.',
          'This is why avoiding permanent loss matters more than chasing large gains.',
        ],
      };
    }
    case 'dividend': {
      const cash = (v.shares * v.dps) / 100;
      const yieldPct = v.price > 0 ? (v.dps / 100 / v.price) * 100 : 0;
      const payout = v.eps > 0 ? (v.dps / v.eps) * 100 : 0;
      return {
        primary: money(cash),
        status: payout > 100 ? 'warn' : 'ok',
        lines: [
          `Cash = ${v.shares.toLocaleString('en-ZA')} shares x ${(v.dps / 100).toFixed(2)} rand = ${money(cash)}`,
          `Dividend yield = ${(v.dps / 100).toFixed(2)} / ${money(v.price)} = ${yieldPct.toFixed(2)}%`,
          `Payout ratio = ${v.dps} / ${v.eps} = ${payout.toFixed(1)}%`,
          payout > 100
            ? 'The payout ratio is above 100%. The dividend exceeds reported earnings, which is rarely sustainable. Investigate before relying on it.'
            : 'Always check the payout ratio alongside the yield. A high yield with a high payout ratio can signal a coming cut.',
          'Dividend withholding tax is deducted at source. The cash you receive is net of that tax.',
        ],
      };
    }
    case 'market-cap': {
      const cap = v.price * v.shares;
      return {
        primary: money(cap),
        status: 'ok',
        lines: [
          `Share price: ${money(v.price)}`,
          `Shares in issue: ${v.shares.toLocaleString('en-ZA')}`,
          `Market capitalisation = ${money(v.price)} x ${v.shares.toLocaleString('en-ZA')} = ${money(cap)}`,
          'Now try a price of R100 with 10 million shares. Compare the two market caps against the two prices.',
          'Price is per unit. It tells you nothing about the size or the value of the company.',
        ],
      };
    }
    case 'pe': {
      if (v.eps <= 0) return { primary: 'Not meaningful', status: 'warn', lines: ['P/E is meaningless when earnings are zero or negative, because the ratio divides by earnings.'] };
      const pe = v.price / (v.eps / 100);
      return {
        primary: `${pe.toFixed(1)}x`,
        status: 'ok',
        lines: [
          `EPS in rands = ${v.eps} / 100 = ${(v.eps / 100).toFixed(2)}`,
          `P/E = ${money(v.price)} / ${(v.eps / 100).toFixed(2)} = ${pe.toFixed(1)} times`,
          `You are paying about R${pe.toFixed(0)} for every R1 of current annual earnings.`,
          `Earnings yield, the inverse, is ${(100 / pe).toFixed(1)}%.`,
          'A P/E is only comparable between similar businesses, and it says nothing about growth, debt or quality.',
        ],
      };
    }
    case 'fee-impact': {
      const project = (rate: number) => {
        const r = rate / 100 / 12;
        const n = v.years * 12;
        return safe(v.amount * Math.pow(1 + r, n) + (r === 0 ? v.monthly * n : v.monthly * ((Math.pow(1 + r, n) - 1) / r)));
      };
      const gross = project(v.grossRate);
      const net = project(v.grossRate - v.feeRate);
      const diff = gross - net;
      return {
        primary: money(diff),
        status: 'warn',
        lines: [
          `Gross return assumed: ${v.grossRate}% per year`,
          `Total fees: ${v.feeRate}% per year`,
          `Net return used: ${(v.grossRate - v.feeRate).toFixed(2)}% per year`,
          `Value before fees: ${money(gross)}`,
          `Value after fees: ${money(net)}`,
          `Cost of fees = ${money(gross)} - ${money(net)} = ${money(diff)}`,
          'Fees compound too. Over long periods they are one of the largest single determinants of your outcome, and one of the few you can control.',
        ],
      };
    }
    case 'retirement': {
      const r = v.rate / 100 / 12;
      const n = v.years * 12;
      const fv = safe(v.current * Math.pow(1 + r, n) + (r === 0 ? v.monthly * n : v.monthly * ((Math.pow(1 + r, n) - 1) / r)));
      const real = v.inflation > -100 ? fv / Math.pow(1 + v.inflation / 100, n) : fv;
      const contributed = v.current + v.monthly * n;
      return {
        primary: money(fv),
        status: 'ok',
        lines: [
          `Number of months = ${v.years} x 12 = ${n}`,
          `Total contributed = ${money(v.current)} + ${money(v.monthly * n)} = ${money(contributed)}`,
          `Assumed growth = ${money(fv)} - ${money(contributed)} = ${money(fv - contributed)}`,
          `Nominal value at retirement: ${money(fv)}`,
          `In today's purchasing power, assuming ${v.inflation}% inflation: ${money(real)}`,
          'The gap between the two lines above is the part people forget. A large nominal figure can buy far less than it sounds.',
          'This is a straight-line illustration using constant assumptions. Real returns arrive unevenly, and the order matters when you are withdrawing. Not a prediction and not advice.',
        ],
      };
    }
    case 'rental-yield': {
      if (v.value <= 0) return { primary: 'Enter a price', status: 'warn', lines: ['Purchase price must be greater than zero.'] };
      const gross = (v.rent * 12) / v.value * 100;
      const net = ((v.rent * 12) - v.costs) / v.value * 100;
      return {
        primary: `${net.toFixed(2)}%`,
        status: net > 0 ? 'ok' : 'bad',
        lines: [
          `Annual rental income = ${money(v.rent)} x 12 = ${money(v.rent * 12)}`,
          `Gross yield = ${money(v.rent * 12)} / ${money(v.value)} = ${gross.toFixed(2)}%`,
          `Net yield = (${money(v.rent * 12)} - ${money(v.costs)}) / ${money(v.value)} = ${net.toFixed(2)}%`,
          net <= 0
            ? 'Your net yield is negative. After levies, rates, insurance, maintenance and vacancy allowance, this property costs you money every month before bond repayments.'
            : 'Gross yield flatters almost every property. Net yield is the honest number, and it still excludes bond repayments, which are financing costs.',
        ],
      };
    }
    case 'bond-repayment': {
      const i = v.rate / 100 / 12;
      const n = v.years * 12;
      if (v.loan <= 0 || n <= 0) return { primary: 'Enter loan details', status: 'warn', lines: ['Loan amount and term must be greater than zero.'] };
      const pay = i === 0 ? v.loan / n : (v.loan * i) / (1 - Math.pow(1 + i, -n));
      const total = pay * n;
      const interest = total - v.loan;
      return {
        primary: money(pay),
        status: 'ok',
        lines: [
          `Monthly interest rate = ${v.rate}% / 12 = ${(v.rate / 12).toFixed(4)}%`,
          `Number of months = ${v.years} x 12 = ${n}`,
          `Monthly repayment = ${money(pay)}`,
          `Total repaid over the term = ${money(total)}`,
          `Total interest paid = ${money(total)} - ${money(v.loan)} = ${money(interest)}`,
          interest > v.loan
            ? 'You will pay more in interest than the amount you borrowed. Shortening the term raises the monthly payment but substantially reduces total interest.'
            : 'Compare total interest paid against the loan amount. Shortening the term reduces total interest significantly.',
        ],
      };
    }
    case 'portfolio-allocation': {
      const sum = v.cash + v.bonds + v.saEquity + v.globalEquity + v.property;
      const parts = [
        { label: 'Cash and money market', pct: v.cash, colour: '#5C574C' },
        { label: 'Bonds', pct: v.bonds, colour: '#33557F' },
        { label: 'South African equities', pct: v.saEquity, colour: '#2F5D46' },
        { label: 'International equities', pct: v.globalEquity, colour: '#C2A05A' },
        { label: 'Listed property', pct: v.property, colour: '#A8623F' },
      ];
      const largest = parts.reduce((a, b) => (b.pct > a.pct ? b : a), parts[0]);
      const growth = v.saEquity + v.globalEquity + v.property;
      return {
        primary: `${largest.label} at ${largest.pct}%`,
        status: sum === 100 ? 'ok' : 'bad',
        lines: [
          `Total of your allocations = ${sum}%`,
          sum !== 100
            ? `Your allocations must total 100%. You are ${sum > 100 ? 'over' : 'under'} by ${Math.abs(100 - sum)} percentage points.`
            : 'Your allocations total 100%.',
          ...parts.map((p) => `${p.label}: ${p.pct}% = ${money((p.pct / 100) * v.total)}`),
          `Growth assets (equities and property) total ${growth}%. Defensive assets (cash and bonds) total ${100 - growth}%.`,
          'This shows concentration, not quality. It does not tell you whether any allocation is suitable for you. We do not produce personalised allocations.',
        ],
        segments: parts,
      };
    }
    case 'cagr': {
      if (v.start <= 0 || v.years <= 0) return { primary: 'Not calculable', status: 'warn', lines: ['Starting value and years must be greater than zero.'] };
      const cagr = (Math.pow(v.end / v.start, 1 / v.years) - 1) * 100;
      return {
        primary: `${cagr.toFixed(2)}%`,
        status: cagr >= 0 ? 'ok' : 'bad',
        lines: [
          `CAGR = (${money(v.end)} / ${money(v.start)})^(1/${v.years}) - 1`,
          `= (${(v.end / v.start).toFixed(4)})^${(1 / v.years).toFixed(4)} - 1 = ${(cagr / 100).toFixed(4)}`,
          `= ${cagr.toFixed(2)}% per year`,
          'CAGR smooths a bumpy journey into one number. It tells you nothing about volatility, and nothing about whether the rate will repeat.',
        ],
      };
    }
    case 'average-price': {
      const totalShares = v.shares1 + v.shares2;
      if (totalShares <= 0) return { primary: 'Enter share quantities', status: 'warn', lines: ['Share quantities must be greater than zero.'] };
      const totalCost = v.shares1 * v.price1 + v.shares2 * v.price2;
      const avg = totalCost / totalShares;
      return {
        primary: money(avg),
        status: 'ok',
        lines: [
          `First purchase: ${v.shares1.toLocaleString('en-ZA')} x ${money(v.price1)} = ${money(v.shares1 * v.price1)}`,
          `Second purchase: ${v.shares2.toLocaleString('en-ZA')} x ${money(v.price2)} = ${money(v.shares2 * v.price2)}`,
          `Total cost = ${money(v.shares1 * v.price1)} + ${money(v.shares2 * v.price2)} = ${money(totalCost)}`,
          `Total shares = ${v.shares1.toLocaleString('en-ZA')} + ${v.shares2.toLocaleString('en-ZA')} = ${totalShares.toLocaleString('en-ZA')}`,
          `Average price = ${money(totalCost)} / ${totalShares.toLocaleString('en-ZA')} = ${money(avg)}`,
          'Note this is not the simple average of the two prices. It is total rands divided by total shares, weighted by quantity.',
          'Keep every trade confirmation. Your base cost records are what make an accurate capital gains calculation possible later.',
        ],
      };
    }
    case 'capital-gain': {
      const gain = v.proceeds - v.baseCost;
      return {
        primary: money(gain),
        status: gain >= 0 ? 'ok' : 'bad',
        lines: [
          `Proceeds on disposal: ${money(v.proceeds)}`,
          `Base cost: ${money(v.baseCost)}`,
          `Capital ${gain >= 0 ? 'gain' : 'loss'} = ${money(v.proceeds)} - ${money(v.baseCost)} = ${money(gain)}`,
          'This is the structure of the calculation only. The taxable amount depends on the inclusion rate applicable in a specific tax year, your other gains and losses, and your circumstances.',
          'Always confirm the current inclusion rate and any annual exclusion directly on the official SARS website. Tax rules change, and we deliberately do not hardcode them.',
        ],
      };
    }
    case 'inflation': {
      const futureCost = v.amount * Math.pow(1 + v.inflation / 100, v.years);
      const futureValue = v.amount * Math.pow(1 + v.growth / 100, v.years);
      const real = futureValue / futureCost;
      return {
        primary: money(v.amount * real),
        status: real >= 1 ? 'ok' : 'bad',
        lines: [
          `Future cost of today's ${money(v.amount)} basket = ${money(v.amount)} x (1 + ${v.inflation / 100})^${v.years} = ${money(futureCost)}`,
          `Future value of your savings = ${money(v.amount)} x (1 + ${v.growth / 100})^${v.years} = ${money(futureValue)}`,
          `Purchasing power ratio = ${money(futureValue)} / ${money(futureCost)} = ${real.toFixed(3)}`,
          `In today's money, your ${money(v.amount)} will buy about ${money(v.amount * real)} worth of goods.`,
          real < 1
            ? 'You will have more rands but be able to buy less. This is the quiet loss that comes from holding only cash over long periods.'
            : 'Your money has kept or grown its purchasing power under these assumptions.',
        ],
      };
    }
    case 'savings-goal': {
      const years = Math.max(0, v.years);
      const months = Math.round(years * 12);
      const inflatedGoal = v.goal * Math.pow(1 + v.inflation / 100, years);
      const grownCurrent = v.current * Math.pow(1 + v.rate / 100, years);
      const gap = inflatedGoal - grownCurrent;
      if (gap <= 0) {
        return {
          primary: money(0),
          status: 'ok',
          lines: [
            `Goal inflated to the deadline = ${money(v.goal)} x (1 + ${v.inflation / 100})^${years} = ${money(inflatedGoal)}`,
            `Existing savings grown = ${money(v.current)} x (1 + ${v.rate / 100})^${years} = ${money(grownCurrent)}`,
            'Your existing savings are projected to reach the inflated goal on their own, so no monthly contribution is required under these assumptions.',
            'Do not treat this as permission to stop saving. The assumed return is not guaranteed, and a single bad year changes the answer.',
          ],
        };
      }
      const r = v.rate / 100 / 12;
      const annuity = r === 0 ? months : (Math.pow(1 + r, months) - 1) / r;
      const monthly = months > 0 && annuity > 0 ? gap / annuity : gap;
      return {
        primary: money(monthly),
        status: 'ok',
        lines: [
          `Goal in future rands = ${money(v.goal)} x (1 + ${v.inflation / 100})^${years} = ${money(inflatedGoal)}`,
          `Existing savings grown = ${money(v.current)} x (1 + ${v.rate / 100})^${years} = ${money(grownCurrent)}`,
          `Gap to close = ${money(inflatedGoal)} - ${money(grownCurrent)} = ${money(gap)}`,
          `Monthly contributions = ${months}`,
          `Monthly saving = ${money(gap)} / ${annuity.toFixed(2)} = ${money(monthly)}`,
          `Over the period you will contribute ${money(monthly * months)} out of your own pocket.`,
          'Set the assumed return to 0% to see the version of this plan that does not depend on markets cooperating.',
        ],
      };
    }
    case 'debt-payoff': {
      const monthlyRate = v.rate / 100 / 12;
      const interestThisMonth = v.balance * monthlyRate;
      if (v.payment <= interestThisMonth) {
        return {
          primary: 'Never at this payment',
          status: 'bad',
          lines: [
            `Monthly interest at ${v.rate}% a year = ${money(v.balance)} x ${(monthlyRate * 100).toFixed(3)}% = ${money(interestThisMonth)}`,
            `Your payment of ${money(v.payment)} does not cover the interest charged, so the balance grows every month and the debt is never cleared.`,
            `You need a payment above ${money(interestThisMonth)} before a single rand reduces the balance.`,
            'This is the arithmetic behind minimum payments that seem to make no difference.',
          ],
        };
      }
      const months = monthlyRate === 0 ? v.balance / v.payment : -Math.log(1 - (v.balance * monthlyRate) / v.payment) / Math.log(1 + monthlyRate);
      const totalPaid = v.payment * months;
      const interest = totalPaid - v.balance;
      const yearsPart = Math.floor(months / 12);
      const monthPart = Math.round(months % 12);
      const duration = yearsPart > 0 ? `${yearsPart} year${yearsPart === 1 ? '' : 's'} ${monthPart} month${monthPart === 1 ? '' : 's'}` : `${Math.round(months)} months`;
      return {
        primary: `${months.toFixed(1)} months`,
        status: interest > v.balance ? 'warn' : 'ok',
        lines: [
          `Monthly interest rate = ${v.rate}% / 12 = ${(monthlyRate * 100).toFixed(3)}%`,
          `Monthly interest charged on the full balance = ${money(interestThisMonth)} at the start`,
          `Months to clear = ${months.toFixed(1)}, or about ${duration}`,
          `Total paid = ${money(v.payment)} x ${months.toFixed(1)} = ${money(totalPaid)}`,
          `Of that, ${money(interest)} is interest and ${money(v.balance)} is the original debt.`,
          interest > v.balance
            ? 'You will pay more in interest than the original amount owed. Raising the payment shortens the term and cuts this figure disproportionately.'
            : 'Compare this with a larger payment. A small increase early removes the most expensive months at the end.',
        ],
      };
    }
    default:
      return { primary: 'Not available', status: 'warn', lines: [] };
  }
};

export type CalcResult = { primary: string; status: 'ok' | 'warn' | 'bad'; lines: string[]; segments?: { label: string; pct: number; colour: string }[] };

export const CalculatorsPage: React.FC = () => {
  const [activeId, setActiveId] = useState('investment-growth');
  const [values, setValues] = useState<Record<string, Record<string, number>>>({});
  const [group, setGroup] = useState<string>('All');

  const spec = CALCULATORS.find((c) => c.id === activeId)!;
  const current = values[activeId] ??
    Object.fromEntries(spec.inputs.map((i) => [i.key, i.default]));

  const setVal = (k: string, val: string) => {
    const n = parseFloat(val);
    setValues({ ...values, [activeId]: { ...current, [k]: isNaN(n) ? 0 : n } });
  };

  const result = useMemo(() => computeCalculator(activeId, current) as CalcResult, [activeId, current]);

  const shown = group === 'All' ? CALCULATORS : CALCULATORS.filter((c) => c.group === group);

  return (
    <div>
      <PageHeader
        eyebrow="Investment Calculators"
        title="Experiment with money you cannot lose."
        intro="Every calculator explains each input, shows the formula, works through the arithmetic step by step, states its assumptions, and never presents a projection as a guarantee."
      >
        <div className="mt-7 flex flex-wrap gap-2">
          {['All', ...GROUPS].map((g) => (
            <button
              key={g}
              onClick={() => setGroup(g)}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors ${
                group === g ? 'bg-accent text-white' : 'bg-surface/[0.08] text-white/70 hover:text-white'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </PageHeader>

      <section className="py-10 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Calculator index */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <h2 className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-3">
              {shown.length} calculators
            </h2>
            <div className="space-y-1.5 lg:sticky lg:top-28">
              {shown.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveId(c.id)}
                  aria-pressed={activeId === c.id}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${
                    activeId === c.id
                      ? 'bg-oxford border-oxford text-paper'
                      : 'bg-surface border-rule text-ink-soft hover:border-accent'
                  } on-dark`}
                >
                  <div className="flex items-center gap-2">
                    <Calculator className="w-3.5 h-3.5 shrink-0" style={{ color: activeId === c.id ? '#C2A05A' : '#244836' }} aria-hidden="true" />
                    <span className="text-[13.5px] font-semibold">{c.name}</span>
                  </div>
                  <div className={`text-[10.5px] font-mono-num mt-0.5 ${activeId === c.id ? 'text-white/70' : 'text-faint'}`}>
                    {c.group}
                  </div>
                </button>
              ))}
            </div>
          </aside>

          {/* Active calculator */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="bg-surface rounded-2xl border border-rule overflow-hidden">
              <div className="p-6 sm:p-8 border-b border-rule">
                <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-accent-strong font-semibold mb-2">
                  {spec.group}
                </p>
                <h2 className="text-2xl font-bold text-ink">{spec.name}</h2>
                <p className="text-sm text-ink-soft mt-2 leading-relaxed">{spec.purpose}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Inputs */}
                <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-rule">
                  <h3 className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-4">
                    Your inputs
                  </h3>
                  <div className="space-y-4">
                    {spec.inputs.map((inp) => (
                      <div key={inp.key}>
                        <label htmlFor={`ow-${activeId}-${inp.key}`} className="block text-[13px] font-semibold text-ink mb-1">
                          {inp.label}
                        </label>
                        <input
                          id={`ow-${activeId}-${inp.key}`}
                          type="number"
                          value={current[inp.key]}
                          min={inp.min}
                          max={inp.max}
                          step={inp.step ?? 1}
                          onChange={(e) => setVal(inp.key, e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 text-[14px] font-mono-num"
                        />
                        <p className="text-[11.5px] text-faint mt-1 leading-snug">{inp.help}</p>
                        {(current[inp.key] < inp.min || current[inp.key] > inp.max) && (
                          <p className="text-[11.5px] text-burgundy mt-1 flex items-center gap-1.5">
                            <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                            Please enter a value between {inp.min} and {inp.max.toLocaleString('en-ZA')}.
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Result */}
                <div className="lg:col-span-7 p-6 sm:p-8 bg-subtle">
                  <h3 className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-4">
                    {spec.outputLabel}
                  </h3>

                  <div
                    className={`p-6 rounded-2xl mb-5 ${
                      result.status === 'ok' ? 'bg-sage' : result.status === 'warn' ? 'bg-brass-tint' : 'bg-rose'
                    }`}
                  >
                    <p className={`text-3xl sm:text-4xl font-bold font-mono-num ${
                      result.status === 'ok' ? 'text-sage-ink' : result.status === 'warn' ? 'text-brass-ink' : 'text-burgundy'
                    }`}>
                      {result.primary}
                    </p>
                  </div>

                  {result.segments && result.segments.some((s) => s.pct > 0) && (
                    <div className="mb-5">
                      <div className="flex h-9 rounded-lg overflow-hidden" role="img" aria-label="Portfolio allocation bar">
                        {result.segments.filter((s) => s.pct > 0).map((s) => (
                          <div
                            key={s.label}
                            style={{ width: `${s.pct}%`, backgroundColor: s.colour }}
                            title={`${s.label}: ${s.pct}%`}
                          />
                        ))}
                      </div>
                      <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {result.segments.map((s) => (
                          <div key={s.label} className="flex items-center gap-2 text-[11.5px] text-ink-soft">
                            <span className="w-3 h-3 rounded shrink-0" style={{ backgroundColor: s.colour }} aria-hidden="true" />
                            <span className="font-mono-num">{s.pct}%</span>
                            <span className="truncate">{s.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-4 rounded-xl bg-oxford mb-5 overflow-x-auto on-dark">
                    <p className="text-[10.5px] font-mono-num uppercase tracking-wider text-accent mb-1.5">
                      Formula
                    </p>
                    <p className="font-mono-num text-[13px] text-brass">{spec.formula}</p>
                  </div>

                  <h4 className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-2.5">
                    Step by step
                  </h4>
                  <div className="space-y-2 mb-5">
                    {result.lines.map((l, i) => (
                      <p key={i} className="text-[13.5px] text-ink-soft leading-relaxed flex items-start gap-2">
                        <span className="font-mono-num text-[10px] mt-1.5 w-4 h-4 rounded-full bg-rule text-muted flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span>{l}</span>
                      </p>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-slate-tint mb-3">
                    <p className="text-[10.5px] font-bold text-slate-ink uppercase tracking-wide mb-2 flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5" aria-hidden="true" />
                      Assumptions
                    </p>
                    <ul className="space-y-1.5">
                      {spec.assumptions.map((a) => (
                        <li key={a} className="text-[12.5px] text-slate-ink">- {a}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-[11.5px] text-faint leading-relaxed">
                    Projections are illustrations, not guarantees. Educational use only. OwnWise Academy
                    does not provide personalised financial advice.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ================================================================== */
/* MARKET TERMINAL (fincept-inspired, fictional data)                  */
/* ================================================================== */
export const TerminalPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => {
  const [tab, setTab] = useState<'watchlist' | 'screener' | 'news' | 'notes'>('watchlist');
  const [sortKey, setSortKey] = useState<string>('marketCap');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [sectorFilter, setSectorFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>('MBUY');
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [watch, setWatch] = useState<string[]>(['MBUY', 'ZNLG', 'THAB', 'NDIV', 'KAMO', 'SAID']);

  const sectors = ['All', ...Array.from(new Set(TERMINAL_INSTRUMENTS.map((i) => i.sector)))];

  const rows = useMemo(() => {
    let r = TERMINAL_INSTRUMENTS.filter((i) => {
      if (tab === 'watchlist' && !watch.includes(i.ticker)) return false;
      if (sectorFilter !== 'All' && i.sector !== sectorFilter) return false;
      if (search && !i.ticker.toLowerCase().includes(search.toLowerCase()) &&
          !i.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
    r = [...r].sort((a, b) => {
      const av = (a as any)[sortKey] ?? 0;
      const bv = (b as any)[sortKey] ?? 0;
      if (typeof av === 'string' || typeof bv === 'string') {
        return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
      }
      return sortDir === 'asc' ? av - bv : bv - av;
    });
    return r;
  }, [tab, watch, sectorFilter, search, sortKey, sortDir]);

  const sortBtn = (key: string, label: string) => (
    <button
      key={key}
      onClick={() => { if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc'); else { setSortKey(key); setSortDir('desc'); } }}
      className={`px-3 py-2.5 text-[11px] font-mono-num uppercase tracking-wider text-left transition-colors ${
        sortKey === key ? 'text-accent' : 'text-white/65 hover:text-white'
      }`}
    >
      {label} {sortKey === key ? (sortDir === 'asc' ? '\u2191' : '\u2193') : ''}
    </button>
  );

  return (
    <div>
      {/* Terminal chrome - dark, dense, data-first */}
      <section className="bg-oxford-deep text-white on-dark">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-mono-num uppercase tracking-[0.2em] text-accent font-semibold mb-3">
                <span className="w-2 h-2 rounded-full bg-accent animate-live-dot" aria-hidden="true" />
                OwnWise Market Terminal
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Learn to read a market screen.
              </h1>
              <p className="mt-3 text-white/70 max-w-2xl leading-relaxed">
                A watchlist, a screener, a company announcement feed and a research journal, modelled on
                professional market terminals. Built so you can explore every column and every number
                without risking a cent.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <button onClick={() => onNavigate('practice')} className="px-4 py-2.5 rounded-full bg-accent hover:bg-accent-strong text-white text-[13px] font-semibold transition-colors">
                Open virtual portfolio
              </button>
              <button onClick={() => onNavigate('company-analysis')} className="px-4 py-2.5 rounded-full border border-white/25 hover:bg-surface/10 text-white text-[13px] font-semibold transition-colors">
                Research template
              </button>
            </div>
          </div>

          {/* Data notice */}
          <div className="mt-6 p-4 rounded-xl bg-brass-tint/10 border border-brass/35">
            <p className="text-[12.5px] text-brass leading-relaxed flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>All data in this terminal is fictional.</strong> {TERMINAL_NOTE}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Terminal body */}
      <section className="bg-oxford text-white pb-12 on-dark">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          {/* Tab bar */}
          <div className="flex gap-1 border-b border-white/10 overflow-x-auto no-scrollbar" role="tablist" aria-label="Terminal modules">
            {([
              ['watchlist', 'Watchlist', LayoutGrid],
              ['screener', 'Screener', Search],
              ['news', 'Announcements', BookOpen],
              ['notes', 'Research Notes', BookOpen],
            ] as const).map(([id, label, Icon]) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                onClick={() => { setTab(id); if (id === 'screener') setSectorFilter('All'); }}
                className={`px-4 py-3 text-[13px] font-semibold border-b-2 transition-colors whitespace-nowrap inline-flex items-center gap-2 ${
                  tab === id ? 'border-accent text-accent bg-accent/10' : 'border-transparent text-white/70 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                {label}
                {id === 'watchlist' && <span className="text-[10px] font-mono-num opacity-60">{watch.length}</span>}
              </button>
            ))}
          </div>

          {/* Toolbar */}
          {tab !== 'notes' && (
            <div className="py-4 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-white/65 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <label htmlFor="ow-terminal-search" className="sr-only">Search instruments</label>
                  <input
                    id="ow-terminal-search"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Ticker or name"
                    className="pl-9 pr-3 py-2 rounded-lg bg-surface/[0.07] border border-white/15 text-[13px] text-white placeholder:text-white/65 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 w-44"
                  />
                </div>
                <select
                  value={sectorFilter}
                  onChange={(e) => setSectorFilter(e.target.value)}
                  aria-label="Filter by sector"
                  className="px-3 py-2 rounded-lg bg-navy border border-white/15 text-[13px] text-white focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 on-dark"
                >
                  {sectors.map((s) => (
                    <option key={s} value={s}>{s === 'All' ? 'All sectors' : s}</option>
                  ))}
                </select>
                <span className="text-[11.5px] font-mono-num text-white/65">{rows.length} instruments</span>
              </div>
              <button
                onClick={() => { setSortKey('marketCap'); setSortDir('desc'); setSearch(''); setSectorFilter('All'); }}
                className="inline-flex items-center gap-1.5 text-[12px] text-white/70 hover:text-white transition-colors self-start sm:self-auto"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset view
              </button>
            </div>
          )}

          {/* WATCHLIST + SCREENER tables */}
          {(tab === 'watchlist' || tab === 'screener') && (
            <div className="rounded-xl border border-white/10 overflow-x-auto">
              <table className="w-full text-[13px]">
                <caption className="sr-only">Fictional market instruments with prices and fundamentals</caption>
                <thead className="bg-surface/[0.05] border-b border-white/10">
                  <tr>
                    {tab === 'watchlist' && <th scope="col" className="px-3 py-2.5 text-left text-[11px] font-mono-num uppercase tracking-wider text-white/65">Watch</th>}
                    {sortBtn('ticker', 'Code')}
                    <th scope="col" className="px-3 py-2.5 text-left text-[11px] font-mono-num uppercase tracking-wider text-white/65">Company</th>
                    <th scope="col" className="px-3 py-2.5 text-left text-[11px] font-mono-num uppercase tracking-wider text-white/65">Sector</th>
                    {sortBtn('price', 'Price')}
                    {sortBtn('dayChangePct', 'Day')}
                    {sortBtn('marketCap', 'Mkt cap')}
                    {sortBtn('sharesInIssue', 'Shares out')}
                    {sortBtn('peRatio', 'P/E')}
                    {sortBtn('dividendYieldPct', 'Yield')}
                    {sortBtn('volume', 'Volume')}
                    {sortBtn('liquidityBand', 'Liquidity')}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.07]">
                  {rows.map((i) => {
                    const up = i.dayChangePct >= 0;
                    return (
                      <tr
                        key={i.ticker}
                        onClick={() => setSelected(i.ticker)}
                        className={`cursor-pointer transition-colors ${selected === i.ticker ? 'bg-accent/12' : 'hover:bg-surface/[0.04]'}`}
                      >
                        {tab === 'watchlist' && (
                          <td className="px-3 py-2.5">
                            <button
                              onClick={(e) => { e.stopPropagation(); setWatch(watch.filter((w) => w !== i.ticker)); }}
                              aria-label={`Remove ${i.ticker} from watchlist`}
                              className="text-accent hover:text-white"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </td>
                        )}
                        <td className="px-3 py-2.5 font-mono-num font-bold text-accent">{i.ticker}</td>
                        <td className="px-3 py-2.5 text-ink-soft">{i.name}</td>
                        <td className="px-3 py-2.5 text-white/70 text-[12px]">{i.sector}</td>
                        <td className="px-3 py-2.5 font-mono-num text-white">{rand(i.price)}</td>
                        <td className="px-3 py-2.5 font-mono-num">
                          <span className={`inline-flex items-center gap-1 ${up ? 'text-[#8FC2A9]' : 'text-rose-ink'}`}>
                            {up ? <ArrowUpRight className="w-3 h-3" aria-hidden="true" /> : <ArrowDownRight className="w-3 h-3" aria-hidden="true" />}
                            {i.dayChangePct.toFixed(1)}%
                          </span>
                        </td>
                        <td className="px-3 py-2.5 font-mono-num text-ink-soft">{i.marketCap > 0 ? money(i.marketCap) : 'n/a'}</td>
                        <td className="px-3 py-2.5 font-mono-num text-white/70">
                          {i.sharesInIssue > 0 ? i.sharesInIssue.toLocaleString('en-ZA') : 'n/a'}
                        </td>
                        <td className="px-3 py-2.5 font-mono-num text-ink-soft">{i.peRatio > 0 ? `${i.peRatio.toFixed(1)}x` : 'n/a'}</td>
                        <td className="px-3 py-2.5 font-mono-num text-ink-soft">{i.dividendYieldPct > 0 ? `${i.dividendYieldPct.toFixed(1)}%` : '-'}</td>
                        <td className="px-3 py-2.5 font-mono-num text-white/70">{(i.volume / 1000).toFixed(0)}k</td>
                        <td className="px-3 py-2.5">
                          <span className={`text-[10.5px] font-mono-num px-2 py-0.5 rounded ${
                            i.liquidityBand === 'High' ? 'bg-[#8FC2A9]/15 text-[#8FC2A9]'
                              : i.liquidityBand === 'Medium' ? 'bg-brass/15 text-brass'
                              : 'bg-[#D89AA5]/15 text-rose-ink'
                          }`}>
                            {i.liquidityBand}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {tab === 'screener' && rows.length < TERMINAL_INSTRUMENTS.filter((i) => !watch.includes(i.ticker)).length && (
                <div className="p-3 border-t border-white/10">
                  <button
                    onClick={() => setWatch([...watch, ...rows.filter((r) => !watch.includes(r.ticker)).map((r) => r.ticker)])}
                    className="inline-flex items-center gap-1.5 text-[12px] text-accent hover:text-white transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add all {rows.length} results to watchlist
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Detail panel */}
          {tab !== 'notes' && selected && (() => {
            const inst = TERMINAL_INSTRUMENTS.find((i) => i.ticker === selected)!;
            return (
              <div className="mt-5 p-5 sm:p-6 rounded-xl bg-navy border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 on-dark">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-xl font-bold font-mono-num text-accent">{inst.ticker}</span>
                    <h2 className="text-lg font-bold text-white">{inst.name}</h2>
                  </div>
                  <div className="flex items-baseline gap-4 mb-4">
                    <span className="text-3xl font-bold font-mono-num text-white">R{rand(inst.price)}</span>
                    <span className={`font-mono-num text-sm ${inst.dayChangePct >= 0 ? 'text-[#8FC2A9]' : 'text-rose-ink'}`}>
                      {inst.dayChangePct >= 0 ? '+' : ''}{inst.dayChangePct.toFixed(2)}%
                    </span>
                  </div>
                  <div className="p-4 rounded-lg bg-accent/12 border-l-2 border-accent">
                    <p className="text-[10.5px] font-mono-num uppercase tracking-wider text-accent mb-1.5">
                      Teaching note
                    </p>
                    <p className="text-[13.5px] text-ink-soft leading-relaxed">{inst.note}</p>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { l: 'Market cap', v: inst.marketCap > 0 ? money(inst.marketCap) : 'n/a' },
                      { l: 'Shares in issue', v: inst.sharesInIssue > 0 ? inst.sharesInIssue.toLocaleString('en-ZA') : 'n/a' },
                      { l: 'P/E ratio', v: inst.peRatio > 0 ? `${inst.peRatio.toFixed(1)}x` : 'Loss making' },
                      { l: 'Dividend yield', v: inst.dividendYieldPct > 0 ? `${inst.dividendYieldPct.toFixed(1)}%` : 'None' },
                      { l: 'Volume today', v: `${(inst.volume / 1000).toFixed(0)}k units` },
                      { l: 'Liquidity', v: inst.liquidityBand },
                    ].map((x) => (
                      <div key={x.l} className="p-3 rounded-lg bg-surface/[0.05] border border-white/10">
                        <div className="text-[10.5px] text-white/65 uppercase tracking-wider">{x.l}</div>
                        <div className="text-[15px] font-bold font-mono-num text-white mt-0.5">{x.v}</div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => onNavigate('calculators')}
                    className="mt-4 w-full py-2.5 rounded-full bg-accent hover:bg-accent-strong text-white text-[12.5px] font-semibold transition-colors"
                  >
                    Check this with the market cap calculator
                  </button>
                </div>
              </div>
            );
          })()}

          {/* NEWS */}
          {tab === 'news' && (
            <div className="space-y-2.5">
              {TERMINAL_NEWS.map((n) => (
                <article key={n.id} className="p-5 rounded-xl bg-navy border border-white/10 hover:border-accent/40 transition-colors on-dark">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="font-mono-num text-[11.5px] text-white/65">{n.time}</span>
                    <span className="text-[10.5px] font-mono-num uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/15 text-accent font-bold">
                      {n.category}
                    </span>
                    <span className="text-[10.5px] font-mono-num uppercase tracking-wider px-2 py-0.5 rounded-full bg-brass/15 text-brass font-bold">
                      Fictional
                    </span>
                  </div>
                  <h2 className="text-[15.5px] font-semibold text-white leading-snug">{n.headline}</h2>
                  <div className="mt-3 p-3.5 rounded-lg bg-accent/10 border-l-2 border-accent">
                    <p className="text-[13px] text-white/80 leading-relaxed">
                      <strong className="text-accent">What to do with this:</strong> {n.teachingNote}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* NOTES */}
          {tab === 'notes' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <label htmlFor="ow-terminal-note" className="block text-[11px] font-mono-num uppercase tracking-wider text-white/65 mb-2">
                  Research journal entry
                </label>
                <textarea
                  id="ow-terminal-note"
                  rows={14}
                  value={notes[selected ?? 'general'] ?? ''}
                  onChange={(e) => setNotes({ ...notes, [selected ?? 'general']: e.target.value })}
                  placeholder={'Write what you would check before acting on any idea. For example:\n\n- What does this company actually sell?\n- Is operating cash flow close to reported profit?\n- How much debt is there?\n- What is the market capitalisation, not just the price?\n- What would make me change my mind?'}
                  className="w-full p-4 rounded-xl bg-navy border border-white/15 text-[13.5px] text-white placeholder:text-white/65 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 leading-relaxed on-dark"
                />
                <p className="mt-3 text-[11.5px] text-white/65 leading-relaxed">
                  Notes are stored only in this browser session for learning purposes. We do not collect,
                  store or transmit your research. Nothing here is shared.
                </p>
              </div>
              <div className="lg:col-span-4">
                <p className="text-[11px] font-mono-num uppercase tracking-wider text-white/65 mb-3">
                  Attach to instrument
                </p>
                <div className="space-y-1.5">
                  <button
                    onClick={() => setSelected(null)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                      selected === null ? 'bg-accent border-accent text-white' : 'bg-surface/[0.05] border-white/10 text-white/75'
                    }`}
                  >
                    General note
                  </button>
                  {TERMINAL_INSTRUMENTS.map((i) => (
                    <button
                      key={i.ticker}
                      onClick={() => setSelected(i.ticker)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                        selected === i.ticker ? 'bg-accent border-accent text-white' : 'bg-surface/[0.05] border-white/10 text-white/75 hover:border-white/25'
                      }`}
                    >
                      <span className="font-mono-num text-[12px]">{i.ticker}</span>
                      <span className="block text-[11px] opacity-60 truncate">{i.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Learning prompt */}
      <section className="py-12 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { t: 'Price is not value', d: 'Compare KAMO at 38 cents with THAB at R84.50. Work out both market caps and see which company is larger.', c: 'calculators' as PageRoute },
            { t: 'Yield is not quality', d: 'NDIV shows a 6.1% yield. Check whether the payout ratio and free cash flow actually support it.', c: 'calculators' as PageRoute },
            { t: 'Loss making, still trading', d: 'ZNLG has no meaningful P/E because it reported a loss. Learn why that column shows n/a.', c: 'financial-statements' as PageRoute },
          ].map((x) => (
            <button key={x.t} onClick={() => onNavigate(x.c)} className="text-left p-6 rounded-2xl bg-surface border border-rule hover:border-accent transition-all group">
              <h3 className="text-lg font-bold text-ink group-hover:text-accent-strong transition-colors">{x.t}</h3>
              <p className="text-[13px] text-ink-soft mt-2 leading-relaxed">{x.d}</p>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-accent-strong mt-3">
                Learn this <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ================================================================== */
/* PRACTICE (paper trading simulator)                                  */
/* ================================================================== */
const START_CASH = 100000;
const TRADE_FEE = 50;

const START_HOLDINGS = [
  { ticker: 'MBUY', name: 'Mbuyiselo Coffee Holdings Ltd', shares: 4000, avgPrice: 1.60, sector: 'Consumer' },
  { ticker: 'THAB', name: 'Thabo Mills Ltd', shares: 120, avgPrice: 82.00, sector: 'Food' },
  { ticker: 'SAID', name: 'SA Industrial Index Tracker ETF', shares: 60, avgPrice: 76.50, sector: 'ETF' },
];

export const PracticePage: React.FC = () => {
  const [holdings, setHoldings] = useState(START_HOLDINGS);
  const [tradeTicker, setTradeTicker] = useState('MBUY');
  const [tradeQty, setTradeQty] = useState(1000);
  const [rationale, setRationale] = useState('');
  const [history, setHistory] = useState<{ time: string; text: string }[]>([]);

  const priceOf = (t: string) => TERMINAL_INSTRUMENTS.find((i) => i.ticker === t)!.price;
  const nameOf = (t: string) => TERMINAL_INSTRUMENTS.find((i) => i.ticker === t)!.name;

  const invested = holdings.reduce((a, h) => a + h.shares * priceOf(h.ticker), 0);
  const cost = holdings.reduce((a, h) => a + h.shares * h.avgPrice, 0);
  const feesPaid = history.length * TRADE_FEE;
  const cash = START_CASH - cost - feesPaid;
  const total = cash + invested;
  const unrealised = invested - cost;

  const bySector = holdings.reduce<Record<string, number>>((acc, h) => {
    const val = h.shares * priceOf(h.ticker);
    acc[h.sector] = (acc[h.sector] ?? 0) + val;
    return acc;
  }, {});
  const largestHolding = [...holdings].sort((a, b) => b.shares * priceOf(b.ticker) - a.shares * priceOf(a.ticker))[0];
  const largestHoldingPct = invested > 0 ? (largestHolding.shares * priceOf(largestHolding.ticker)) / invested * 100 : 0;

  const buy = () => {
    if (tradeQty <= 0) return;
    const price = priceOf(tradeTicker);
    const totalCost = tradeQty * price + TRADE_FEE;
    if (totalCost > cash) {
      setHistory([{ time: new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' }), text: `Rejected: insufficient virtual cash for ${tradeQty} ${tradeTicker}. Needed ${money(totalCost)}, available ${money(cash)}.` }, ...history]);
      return;
    }
    setHoldings((prev) => {
      const existing = prev.find((h) => h.ticker === tradeTicker);
      if (existing) {
        const newShares = existing.shares + tradeQty;
        const newAvg = (existing.shares * existing.avgPrice + tradeQty * price) / newShares;
        return prev.map((h) => (h.ticker === tradeTicker ? { ...h, shares: newShares, avgPrice: newAvg } : h));
      }
      return [...prev, { ticker: tradeTicker, name: nameOf(tradeTicker), shares: tradeQty, avgPrice: price, sector: TERMINAL_INSTRUMENTS.find((i) => i.ticker === tradeTicker)!.sector }];
    });
    setHistory([{ time: new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' }), text: `BUY ${tradeQty.toLocaleString('en-ZA')} ${tradeTicker} at ${money(price)}. Reason given: ${rationale || 'no reason recorded'}. Fee ${money(TRADE_FEE)}.` }, ...history]);
    setRationale('');
  };

  const sell = () => {
    const h = holdings.find((x) => x.ticker === tradeTicker);
    if (!h || tradeQty <= 0 || tradeQty > h.shares) {
      setHistory([{ time: new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' }), text: `Rejected: you cannot sell ${tradeQty} of ${tradeTicker}. Check your holding.` }, ...history]);
      return;
    }
    const price = priceOf(tradeTicker);
    setHoldings((prev) => prev
      .map((x) => (x.ticker === tradeTicker ? { ...x, shares: x.shares - tradeQty } : x))
      .filter((x) => x.shares > 0));
    setHistory([{ time: new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' }), text: `SELL ${tradeQty.toLocaleString('en-ZA')} ${tradeTicker} at ${money(price)}. Reason given: ${rationale || 'no reason recorded'}. Fee ${money(TRADE_FEE)}.` }, ...history]);
    setRationale('');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Practise Investing"
        title="R100 000 of virtual money. Zero real risk."
        intro="Build a simulated portfolio, record your reasoning for every trade, and watch how diversification, fees and concentration affect the outcome. All money is virtual. All prices are fictional. No real money is involved anywhere."
      >
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { l: 'Virtual cash', v: money(cash), c: '#2F5D46' },
            { l: 'Portfolio value', v: money(invested), c: '#ffffff' },
            { l: 'Unrealised P/L', v: money(unrealised), c: unrealised >= 0 ? '#8FC2A9' : '#D89AA5' },
            { l: 'Total account', v: money(total), c: '#C2A05A' },
          ].map((s) => (
            <div key={s.l} className="p-4 rounded-xl bg-surface/[0.06] border border-white/10">
              <div className="text-[11px] text-white/70 uppercase tracking-wider">{s.l}</div>
              <div className="text-xl font-bold font-mono-num mt-1" style={{ color: s.c }}>{s.v}</div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[11.5px] text-white/65">
          Starting balance {money(START_CASH)}. A flat {money(TRADE_FEE)} trading fee is applied to every
          trade so you can see how costs accumulate. All prices are fictional and fixed for this exercise.
        </p>
      </PageHeader>

      <section className="py-10 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Holdings */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-surface rounded-2xl border border-rule overflow-hidden">
              <div className="px-6 py-4 border-b border-rule">
                <h2 className="text-lg font-bold text-ink">Your virtual holdings</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[13px]">
                  <caption className="sr-only">Virtual portfolio holdings</caption>
                  <thead className="bg-subtle text-[11px] font-mono-num uppercase tracking-wider text-muted">
                    <tr>
                      <th scope="col" className="text-left py-3 px-4">Code</th>
                      <th scope="col" className="text-left py-3 px-4">Instrument</th>
                      <th scope="col" className="text-right py-3 px-4">Shares</th>
                      <th scope="col" className="text-right py-3 px-4">Avg cost</th>
                      <th scope="col" className="text-right py-3 px-4">Price</th>
                      <th scope="col" className="text-right py-3 px-4">Value</th>
                      <th scope="col" className="text-right py-3 px-4">P/L</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule">
                    {holdings.map((h) => {
                      const p = priceOf(h.ticker);
                      const val = h.shares * p;
                      const pl = val - h.shares * h.avgPrice;
                      const plPct = ((p - h.avgPrice) / h.avgPrice) * 100;
                      return (
                        <tr key={h.ticker}>
                          <td className="py-3 px-4 font-mono-num font-bold text-accent-strong">{h.ticker}</td>
                          <td className="py-3 px-4 text-ink-soft">{h.name}</td>
                          <td className="py-3 px-4 text-right font-mono-num">{h.shares.toLocaleString('en-ZA')}</td>
                          <td className="py-3 px-4 text-right font-mono-num text-muted">{rand(h.avgPrice)}</td>
                          <td className="py-3 px-4 text-right font-mono-num">{rand(p)}</td>
                          <td className="py-3 px-4 text-right font-mono-num font-semibold">{money(val)}</td>
                          <td className={`py-3 px-4 text-right font-mono-num font-semibold ${pl >= 0 ? 'text-sage-ink' : 'text-burgundy'}`}>
                            {money(pl)} ({plPct.toFixed(1)}%)
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="bg-subtle font-mono-num font-bold text-ink">
                    <tr>
                      <td colSpan={5} className="py-3 px-4 text-right">Total invested</td>
                      <td className="py-3 px-4 text-right">{money(invested)}</td>
                      <td className={`py-3 px-4 text-right ${unrealised >= 0 ? 'text-sage-ink' : 'text-burgundy'}`}>{money(unrealised)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Trade ticket */}
            <div className="bg-surface rounded-2xl border border-rule p-6">
              <h2 className="text-lg font-bold text-ink mb-1.5">Place a virtual trade</h2>
              <p className="text-[13px] text-muted mb-5">
                You must record a reason. In real investing, the reason you wrote at the time is the most
                valuable record you will ever own.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="ow-ticker" className="block text-[12.5px] font-semibold text-ink mb-1.5">Instrument</label>
                  <select
                    id="ow-ticker"
                    value={tradeTicker}
                    onChange={(e) => setTradeTicker(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 text-[13.5px]"
                  >
                    {TERMINAL_INSTRUMENTS.filter((i) => i.sector !== 'Bonds').map((i) => (
                      <option key={i.ticker} value={i.ticker}>{i.ticker} - {money(i.price)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ow-qty" className="block text-[12.5px] font-semibold text-ink mb-1.5">Quantity</label>
                  <input
                    id="ow-qty"
                    type="number"
                    min={1}
                    value={tradeQty}
                    onChange={(e) => setTradeQty(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 text-[13.5px] font-mono-num"
                  />
                </div>
                <div>
                  <label htmlFor="ow-cost" className="block text-[12.5px] font-semibold text-ink mb-1.5">Total cost</label>
                  <div id="ow-cost" className="px-3.5 py-2.5 rounded-xl bg-subtle border border-rule font-mono-num text-[13.5px]">
                    {money(tradeQty * priceOf(tradeTicker) + TRADE_FEE)}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="ow-rationale" className="block text-[12.5px] font-semibold text-ink mb-1.5">
                  Why are you making this trade?
                </label>
                <textarea
                  id="ow-rationale"
                  rows={2}
                  value={rationale}
                  onChange={(e) => setRationale(e.target.value)}
                  placeholder="For example: revenue grew but I want to check whether operating cash flow kept pace."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 text-[13.5px]"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button onClick={buy} className="px-5 py-2.5 rounded-full bg-[#2E6B4F] hover:bg-[#1B4232] text-white text-[13px] font-semibold transition-colors">
                  Buy (virtual)
                </button>
                <button onClick={sell} className="px-5 py-2.5 rounded-full bg-burgundy hover:bg-[#52202A] text-white text-[13px] font-semibold transition-colors">
                  Sell (virtual)
                </button>
                <button
                  onClick={() => { setHoldings(START_HOLDINGS); setHistory([]); }}
                  className="px-5 py-2.5 rounded-full border border-rule hover:border-ink text-ink text-[13px] font-semibold transition-colors"
                >
                  Reset portfolio
                </button>
              </div>
            </div>

            {/* Journal */}
            <div className="bg-surface rounded-2xl border border-rule p-6">
              <h2 className="text-lg font-bold text-ink mb-4">Portfolio history</h2>
              {history.length === 0 ? (
                <p className="text-[13px] text-faint">
                  No trades yet. Place a virtual trade above and your reasoning will be recorded here.
                </p>
              ) : (
                <div className="space-y-2">
                  {history.map((h, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-subtle border border-rule flex items-start gap-3">
                      <span className="font-mono-num text-[11px] text-faint shrink-0 mt-0.5">{h.time}</span>
                      <span className="text-[13px] text-ink-soft leading-relaxed">{h.text}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Analysis sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-oxford text-white rounded-2xl p-6 on-dark">
              <h2 className="text-[11px] font-mono-num uppercase tracking-wider text-accent mb-4">
                Diversification view
              </h2>
              {invested > 0 ? (
                <>
                  <div className="flex h-8 rounded-lg overflow-hidden mb-4" role="img" aria-label="Sector allocation">
                    {Object.entries(bySector).map(([sec, val], i) => (
                      <div
                        key={sec}
                        style={{ width: `${(val / invested) * 100}%`, backgroundColor: ['#2F5D46', '#C2A05A', '#33557F', '#A8623F', '#6E2B38', '#5C574C'][i % 6] }}
                        title={`${sec}: ${((val / invested) * 100).toFixed(0)}%`}
                      />
                    ))}
                  </div>
                  <div className="space-y-2">
                    {Object.entries(bySector).sort((a, b) => b[1] - a[1]).map(([sec, val], i) => (
                      <div key={sec} className="flex items-center justify-between text-[12.5px]">
                        <span className="flex items-center gap-2 text-white/80">
                          <span className="w-3 h-3 rounded" style={{ backgroundColor: ['#2F5D46', '#C2A05A', '#33557F', '#A8623F', '#6E2B38', '#5C574C'][i % 6] }} aria-hidden="true" />
                          {sec}
                        </span>
                        <span className="font-mono-num">{((val / invested) * 100).toFixed(0)}%</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-[13px] text-white/70">Buy something to see your sector exposure.</p>
              )}
            </div>

            <div className="bg-surface rounded-2xl border border-rule p-6">
              <h2 className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-4">
                Concentration checks
              </h2>
              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between text-[12.5px] mb-1">
                    <span className="text-ink-soft">Largest single holding</span>
                    <span className="font-mono-num font-bold text-ink">{largestHoldingPct.toFixed(0)}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-rule overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${Math.min(largestHoldingPct, 100)}%`, backgroundColor: largestHoldingPct > 40 ? '#6E2B38' : largestHoldingPct > 20 ? '#C2A05A' : '#2E6B4F' }} />
                  </div>
                  <p className="text-[11px] text-faint mt-1">
                    {largestHolding.ticker} at {largestHoldingPct.toFixed(0)}% of invested value.
                    {largestHoldingPct > 40 ? ' Above 40% in one instrument is significant concentration risk.' : largestHoldingPct > 20 ? ' Above 20% in one instrument is worth thinking about deliberately.' : ' Reasonably spread at this level.'}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-brass-tint">
                  <p className="text-[11.5px] text-brass-ink leading-relaxed">
                    <strong>Number of holdings:</strong> {holdings.length}. Diversification reduces
                    concentration risk. It does not eliminate investment risk.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-tint">
                  <p className="text-[11.5px] text-slate-ink leading-relaxed">
                    <strong>Fees paid so far:</strong> {money(feesPaid)} across {history.length} trades.
                    At {money(TRADE_FEE)} per trade, frequent trading becomes expensive quickly.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-rose border-l-4 border-rose-ink">
              <p className="text-[11px] font-bold text-burgundy uppercase tracking-wide mb-2">
                Important
              </p>
              <p className="text-[12.5px] text-rose-ink leading-relaxed">
                All money in this simulator is virtual and all prices are fictional. Simulated performance
                is not evidence that you will achieve any particular outcome with real money. This tool
                exists so you can learn before putting your savings at risk.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
