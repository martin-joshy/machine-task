import { useState } from "react"
import { format } from "date-fns"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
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
import { CalendarIcon, X } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ExpenseFilters } from "@/lib/api"
import { CATEGORIES } from "@/lib/api"

interface FiltersProps {
  filters: ExpenseFilters
  onChange: (filters: ExpenseFilters) => void
}

export function Filters({ filters, onChange }: FiltersProps) {
  const [dateFrom, setDateFrom] = useState<Date | undefined>(
    filters.date_from ? new Date(filters.date_from) : undefined
  )
  const [dateTo, setDateTo] = useState<Date | undefined>(
    filters.date_to ? new Date(filters.date_to) : undefined
  )

  const updateFilter = (key: keyof ExpenseFilters, value: string) => {
    onChange({ ...filters, [key]: value || undefined })
  }

  const clearFilters = () => {
    setDateFrom(undefined)
    setDateTo(undefined)
    onChange({})
  }

  const hasFilters = filters.category || filters.date_from || filters.date_to || filters.title

  return (
    <div className="flex flex-wrap items-end gap-4">
      <div className="flex flex-col gap-1.5">
        <Label>Search</Label>
        <Input
          placeholder="Search by title..."
          value={filters.title || ""}
          onChange={(e) => updateFilter("title", e.target.value)}
          className="w-[200px]"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>Category</Label>
        <Select
          value={filters.category || "all"}
          onValueChange={(v) => updateFilter("category", v === "all" ? "" : (v ?? ""))}
        >
          <SelectTrigger>
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>From</Label>
        <Popover>
          <PopoverTrigger
            render={
              <Button variant="outline" className={cn("w-[160px] justify-start text-left font-normal", !dateFrom && "text-muted-foreground")}>
                <CalendarIcon />
                {dateFrom ? format(dateFrom, "PPP") : "Start date"}
              </Button>
            }
          />
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={dateFrom}
              onSelect={(d) => {
                setDateFrom(d)
                updateFilter("date_from", d ? format(d, "yyyy-MM-dd") : "")
              }}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>To</Label>
        <Popover>
          <PopoverTrigger
            render={
              <Button variant="outline" className={cn("w-[160px] justify-start text-left font-normal", !dateTo && "text-muted-foreground")}>
                <CalendarIcon />
                {dateTo ? format(dateTo, "PPP") : "End date"}
              </Button>
            }
          />
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={dateTo}
              onSelect={(d) => {
                setDateTo(d)
                updateFilter("date_to", d ? format(d, "yyyy-MM-dd") : "")
              }}
            />
          </PopoverContent>
        </Popover>
      </div>

      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          <X className="size-4" />
          Clear
        </Button>
      )}
    </div>
  )
}
