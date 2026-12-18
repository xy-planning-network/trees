import { DateRangeAction } from "@/entry"

export interface DateRange {
  minDate: number
  maxDate: number
}

export interface DateRangeProps {
  param: string
  actions?: DateRangeAction[]
  maxRange?: number
  maxValue?: Date | null
  minValue?: Date
}

export type DateSearchProp = string | DateRangeProps
