import { useState, useEffect, useCallback } from "react"
import { format } from "date-fns"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ExpenseForm } from "@/components/ExpenseForm"
import { ExpenseList } from "@/components/ExpenseList"
import { Filters } from "@/components/Filters"
import { MonthlySummary } from "@/components/MonthlySummary"
import { Pagination } from "@/components/Pagination"
import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  getMonthlySummary,
} from "@/lib/api"
import type { Expense, ExpenseCreate, ExpenseFilters, MonthlySummary as MonthlySummaryType } from "@/lib/api"

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [summary, setSummary] = useState<MonthlySummaryType | null>(null)
  const [filters, setFilters] = useState<ExpenseFilters>({})
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const pageSize = 10

  const fetchExpenses = useCallback(async () => {
    try {
      const data = await getExpenses(filters, currentPage, pageSize)
      setExpenses(data.items)
      setTotalPages(data.total_pages)
      setTotal(data.total)
    } catch (err) {
      console.error("Failed to fetch expenses:", err)
    }
  }, [filters, currentPage])

  const fetchSummary = useCallback(async () => {
    try {
      const month = format(new Date(), "yyyy-MM-01")
      const data = await getMonthlySummary(month)
      setSummary(data)
    } catch (err) {
      console.error("Failed to fetch summary:", err)
    }
  }, [])

  useEffect(() => {
    setLoading(true)
    Promise.all([fetchExpenses(), fetchSummary()]).finally(() => setLoading(false))
  }, [fetchExpenses, fetchSummary])

  const handleCreate = async (expense: ExpenseCreate) => {
    try {
      await createExpense(expense)
      await fetchExpenses()
      await fetchSummary()
    } catch (err) {
      console.error("Failed to create expense:", err)
    }
  }

  const handleUpdate = async (expense: ExpenseCreate) => {
    if (!editingExpense) return
    try {
      await updateExpense(editingExpense.id, expense)
      setEditingExpense(null)
      await fetchExpenses()
      await fetchSummary()
    } catch (err) {
      console.error("Failed to update expense:", err)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteExpense(id)
      await fetchExpenses()
      await fetchSummary()
    } catch (err) {
      console.error("Failed to delete expense:", err)
    }
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleFiltersChange = (newFilters: ExpenseFilters) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Expense Tracker</h1>
          <ExpenseForm
            onSubmit={handleCreate}
            onClose={() => {}}
            trigger={
              <Button>
                <Plus className="size-4" />
                Add Expense
              </Button>
            }
          />
        </div>

        <div className="mb-8">
          <MonthlySummary summary={summary} />
        </div>

        <div className="mb-6">
          <Filters filters={filters} onChange={handleFiltersChange} />
        </div>

        {loading ? (
          <div className="text-center py-12 text-muted-foreground">Loading...</div>
        ) : (
          <>
            <ExpenseList
              expenses={expenses}
              onEdit={setEditingExpense}
              onDelete={handleDelete}
            />
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-muted-foreground">
                Showing {expenses.length} of {total} expenses
              </p>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </>
        )}

        {editingExpense && (
          <ExpenseForm
            onSubmit={handleUpdate}
            editingExpense={editingExpense}
            onClose={() => setEditingExpense(null)}
          />
        )}
      </div>
    </div>
  )
}

export default App
