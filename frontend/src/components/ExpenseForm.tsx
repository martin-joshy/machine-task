import { useState, useEffect } from "react"
import { format } from "date-fns"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Expense, ExpenseCreate, Category } from "@/lib/api"
import { CATEGORIES } from "@/lib/api"

interface ExpenseFormProps {
  onSubmit: (expense: ExpenseCreate) => void
  editingExpense?: Expense | null
  onClose: () => void
  trigger?: React.ReactElement
}

export function ExpenseForm({ onSubmit, editingExpense, onClose, trigger }: ExpenseFormProps) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState<Category>("Other")
  const [date, setDate] = useState<Date>(new Date())
  const [note, setNote] = useState("")
  const [titleError, setTitleError] = useState("")

  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title)
      setAmount(editingExpense.amount)
      setCategory(editingExpense.category)
      setDate(new Date(editingExpense.date))
      setNote(editingExpense.note || "")
      setOpen(true)
    }
  }, [editingExpense])

  useEffect(() => {
    if (!open && !editingExpense) {
      setTitle("")
      setAmount("")
      setCategory("Other")
      setDate(new Date())
      setNote("")
      setTitleError("")
    }
  }, [open, editingExpense])

  const handleTitleChange = (value: string) => {
    setTitle(value)
    if (value.length > 225) {
      setTitleError(`Title must be 225 characters or less (${value.length}/225)`)
    } else {
      setTitleError("")
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.length > 225) {
      setTitleError(`Title must be 225 characters or less (${title.length}/225)`)
      return
    }
    onSubmit({
      title,
      amount: parseFloat(amount),
      category,
      date: format(date, "yyyy-MM-dd"),
      note: note || null,
    })
    setOpen(false)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) onClose() }}>
      {trigger && <DialogTrigger render={trigger} />}
      {!trigger && (
        <DialogTrigger
          render={<Button>Add Expense</Button>}
        />
      )}
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{editingExpense ? "Edit Expense" : "Add Expense"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="e.g. Coffee at Starbucks"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              maxLength={225}
              required
            />
            {titleError && (
              <p className="text-sm text-destructive">{titleError}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>Date</Label>
            <Popover>
              <PopoverTrigger
                render={
                  <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
                    <CalendarIcon />
                    {date ? format(date, "PPP") : "Pick a date"}
                  </Button>
                }
              />
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => d && setDate(d)}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="note">Note (optional)</Label>
            <Textarea
              id="note"
              placeholder="Additional details..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <Button type="button" variant="outline" onClick={() => { setOpen(false); onClose() }}>
              Cancel
            </Button>
            <Button type="submit">
              {editingExpense ? "Update" : "Add"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
