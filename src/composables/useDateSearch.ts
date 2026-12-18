import { computed, ref, toValue, type MaybeRefOrGetter } from "vue"
import type { DateRange, DateRangeProps, DateSearchProp } from "./date"

/**
 * useDateSearch manages the date-range filter shared by list components.
 *
 * `dateSearch` is the component's configuration: a bare string is shorthand for
 * `{ param }`, and undefined means date searching is disabled.
 */
export function useDateSearch(
  dateSearch: MaybeRefOrGetter<DateSearchProp | undefined>
) {
  const dateRange = ref<DateRange>({ minDate: 0, maxDate: 0 })

  /** config is the normalized dateSearch; undefined when date searching is disabled. */
  const config = computed((): DateRangeProps | undefined => {
    const value = toValue(dateSearch)
    return typeof value === "string" ? { param: value } : value
  })

  /** isConfigured is true when date searching is enabled for the component. */
  const isConfigured = computed(() => !!config.value)

  /** pickerProps is config minus `param`, ready to bind to a DateRangePicker. */
  const pickerProps = computed(() => {
    if (!config.value) return undefined
    const { actions, maxRange, maxValue, minValue } = config.value
    return { actions, maxRange, maxValue, minValue }
  })

  /** params is the min/max query params namespaced by `param`, empty when disabled. */
  const params = computed((): Record<string, number | null> => {
    if (!config.value) return {}
    const { param } = config.value
    return {
      [`${param}.minDate`]: dateRange.value.minDate || null,
      [`${param}.maxDate`]: dateRange.value.maxDate || null,
    }
  })

  return {
    dateParams: params,
    datePickerProps: pickerProps,
    dateRange,
    dateSearchConfigured: isConfigured,
    dateSearchProps: config,
  }
}
