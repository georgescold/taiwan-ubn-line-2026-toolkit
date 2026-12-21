# Taiwan UBN (統一編號) & LINE Official Account Nov 2026 Toolkit

Zero-dependency TypeScript utilities for Taiwanese SMEs and LINE Messaging API developers, open-sourced by **[KeGrid 客格 CRM](https://kegrid.com/)**.

## Included Utilities

1. **Taiwan 8-digit UBN Validator (`isValidTaiwanUbn`)** - Implements the 2023 Taiwan Ministry of Finance (財政部) modulo-5 checksum specification, including the 7th-digit `7` edge case.
2. **LINE Official Account Nov 2026 Taiwan Pricing Calculator (`calculateTaiwanLine2026Cost`)** - Models the official November 1, 2026 Taiwan LINE OA fee tiers (`NT$0` / `NT$1,000` / `NT$1,400` + `NT$0.20` / `NT$0.15` overage) to estimate Multicast segmentation savings.
3. **Taiwan 5% Business Tax Quote Calculator (`calculateTaiwanVatQuote`)** - Computes untaxed subtotal, 5% 營業稅, and grand total in TWD.

## Free Online Interactive Tools (No Login Required)

- **LINE OA 2026 Broadcast Cost & Segmentation Savings Calculator**: https://kegrid.com/calculator
- **Taiwan 8-Digit UBN Lookup & 5% VAT PDF Quote Generator**: https://kegrid.com/tools/taiwan-quote-generator
- **LINE CRM Comparison (Super 8 / Omnichat / Vital CRM / OakMega)**: https://kegrid.com/alternative-super8
- **Taiwan SME LINE CRM Practical Guides (繁體中文)**: https://kegrid.com/guides

## Quick Usage

```ts
import {
  isValidTaiwanUbn,
  calculateTaiwanLine2026Cost,
  calculateTaiwanVatQuote,
} from "./src/index";

console.log(isValidTaiwanUbn("22099131")); // true (TSMC)
console.log(isValidTaiwanUbn("20828393")); // true (Acer)
console.log(isValidTaiwanUbn("03557017")); // true (7th digit = 7 edge case)

// 15,000 LINE friends x 4 broadcasts = 60,000 msgs/month -> NT$12,000/month
console.log(calculateTaiwanLine2026Cost(60000));
// Segmented 30% Multicast (18,000 msgs/month) -> NT$3,800/month (saves NT$8,200/month)
console.log(calculateTaiwanLine2026Cost(18000));

console.log(calculateTaiwanVatQuote([{ qty: 1, unitPriceTwd: 24900 }]));
// { subtotalTwd: 24900, taxTwd: 1245, totalTwd: 26145 }
```

## 繁體中文說明

本開源工具箱由 **[KeGrid 客格 CRM](https://kegrid.com/)** 維護，協助台灣開發者與中小企業快速串接：

- **2023 財政部最新 8 碼統一編號檢核規則**（支援第 7 碼為 `7` 的特殊進位邏輯）
- **2026 年 11 月台灣 LINE 官方帳號新制訊息費計算**（比較全體群發與標籤分眾 Multicast 省下的月費）
- **台灣 5% 營業稅含稅報價金額試算**

想直接使用免寫程式的線上免費版本，歡迎前往 [LINE 2026 省費計算機](https://kegrid.com/calculator) 或 [台灣 5% 含稅統編報價單產生器](https://kegrid.com/tools/taiwan-quote-generator)。

## License

MIT
