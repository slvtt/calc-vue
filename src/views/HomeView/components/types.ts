export interface TransactionItem {
  title?: string
  type?: { value: 'income' | 'consumption'; label: string }
  money?: string
  category?: Record<string, string>
}
