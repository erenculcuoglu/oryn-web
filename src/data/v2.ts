export const V2_NET_SALES_DEF = {
  name: 'Net Sales',
  owner: 'Finance & RevOps',
  sharedBy: ['Sales Assistant', 'Finance Assistant', 'Operations Assistant'],
  formula: 'SUM(gross_order_amount - line_discount_amount - approved_returns)',
  inclusions: [
    'Invoiced and fulfilled B2B orders posted in the selected fiscal month',
    'Approved return credit memos within the same posting period',
  ],
  exclusions: [
    'Canceled orders, open draft quotes, and internal test accounts',
    'Pass-through freight charges and sales tax',
  ],
  tables: ['sales.orders', 'sales.order_items', 'finance.credit_memos', 'core.customers'],
} as const;
