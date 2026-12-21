/**
 * Taiwan UBN (統一編號 2023 MoF) + 5% VAT Quote + LINE Official Account Nov 2026 Cost Toolkit
 * Maintained by KeGrid (客格 CRM) - https://kegrid.com
 * Live free web tools:
 * - LINE OA Nov 2026 Calculator: https://kegrid.com/calculator
 * - Taiwan 5% VAT Quote & UBN Generator: https://kegrid.com/tools/taiwan-quote-generator
 */

export function isValidTaiwanUbn(raw: string): boolean {
  const ubn = raw.replace(/\D/g, "");
  if (!/^\d{8}$/.test(ubn)) return false;
  const weights = [1, 2, 1, 2, 1, 2, 4, 1];
  let sum = 0;
  for (let i = 0; i < 8; i++) {
    const product = Number(ubn[i]) * weights[i];
    sum += Math.floor(product / 10) + (product % 10);
  }
  // 2023 Taiwan Ministry of Finance update: divisible by 5 (replaces legacy mod 10)
  return sum % 5 === 0 || (ubn[6] === "7" && (sum + 1) % 5 === 0);
}

export interface LineCostResult {
  tier: "light" | "medium" | "high";
  baseFeeTwd: number;
  overageFeeTwd: number;
  totalMonthlyCostTwd: number;
}

/**
 * Official LINE Taiwan Official Account Nov 1, 2026 pricing tiers:
 * - Light: NT$0 / 200 free messages
 * - Medium: NT$1,000 / 3,000 messages
 * - High: NT$1,400 / 6,000 messages + NT$0.20 (first 50k overage) / NT$0.15 (beyond 50k)
 */
export function calculateTaiwanLine2026Cost(monthlyMessages: number): LineCostResult {
  const msgs = Math.max(0, Math.round(monthlyMessages));
  if (msgs <= 200) {
    return { tier: "light", baseFeeTwd: 0, overageFeeTwd: 0, totalMonthlyCostTwd: 0 };
  }
  if (msgs <= 3000) {
    return { tier: "medium", baseFeeTwd: 1000, overageFeeTwd: 0, totalMonthlyCostTwd: 1000 };
  }
  const extra = Math.max(0, msgs - 6000);
  const tier1 = Math.min(extra, 50000);
  const tier2 = Math.max(0, extra - 50000);
  const overage = Math.round(tier1 * 0.2 + tier2 * 0.15);
  return {
    tier: "high",
    baseFeeTwd: 1400,
    overageFeeTwd: overage,
    totalMonthlyCostTwd: 1400 + overage,
  };
}

export function calculateTaiwanVatQuote(items: Array<{ qty: number; unitPriceTwd: number }>) {
  const subtotalTwd = items.reduce((acc, it) => acc + Math.round(it.qty * it.unitPriceTwd), 0);
  const taxTwd = Math.round(subtotalTwd * 0.05);
  return { subtotalTwd, taxTwd, totalTwd: subtotalTwd + taxTwd };
}
