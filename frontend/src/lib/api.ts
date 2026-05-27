import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:8000/api",
})

export type Category = "Food" | "Transport" | "Shopping" | "Bills" | "Entertainment" | "Other"

export const CATEGORIES: Category[] = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"]

export interface Expense {
  id: string
  title: string
  amount: string
  category: Category
  date: string
  note: string | null
  created_at: string
}

export interface ExpenseCreate {
  title: string
  amount: number
  category: Category
  date: string
  note?: string | null
}

export interface ExpenseUpdate {
  title?: string
  amount?: number
  category?: Category
  date?: string
  note?: string | null
}

export interface CategorySummary {
  category: Category
  total: string
}

export interface MonthlySummary {
  month: string
  total: string
  breakdown: CategorySummary[]
}

export interface ExpenseFilters {
  category?: Category | ""
  date_from?: string
  date_to?: string
  title?: string
}

export interface PaginatedResponse {
  items: Expense[]
  total: number
  page: number
  page_size: number
  total_pages: number
}

export async function getExpenses(filters?: ExpenseFilters, page: number = 1, pageSize: number = 10): Promise<PaginatedResponse> {
  const params = new URLSearchParams()
  if (filters?.category) params.set("category", filters.category)
  if (filters?.date_from) params.set("date_from", filters.date_from)
  if (filters?.date_to) params.set("date_to", filters.date_to)
  if (filters?.title) params.set("title", filters.title)
  params.set("page", page.toString())
  params.set("page_size", pageSize.toString())
  const { data } = await api.get<PaginatedResponse>(`/expenses?${params}`)
  return data
}

export async function createExpense(expense: ExpenseCreate): Promise<Expense> {
  const { data } = await api.post<Expense>("/expenses", expense)
  return data
}

export async function updateExpense(id: string, expense: ExpenseUpdate): Promise<Expense> {
  const { data } = await api.put<Expense>(`/expenses/${id}`, expense)
  return data
}

export async function deleteExpense(id: string): Promise<void> {
  await api.delete(`/expenses/${id}`)
}

export async function getMonthlySummary(month: string): Promise<MonthlySummary> {
  const { data } = await api.get<MonthlySummary>(`/expenses/summary?month=${month}`)
  return data
}
