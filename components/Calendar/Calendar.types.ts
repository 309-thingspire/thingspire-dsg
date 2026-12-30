import type { HTMLAttributes } from 'react';

export type CalendarType = 'date' | 'dateRange';

export interface CalendarRangeSelection {
  start: Date | null;
  end: Date | null;
}

export interface CalendarMonthChangePayload {
  month: number;
  year: number;
}

/** Every fixed text of the calendar. Month, weekday and day names come from `locale`. */
export interface CalendarLabels {
  previousMonth: string;
  nextMonth: string;
  date: string;
  time: string;
  start: string;
  startTime: string;
  end: string;
  endTime: string;
  cancel: string;
  apply: string;
  datePlaceholder: string;
  timePlaceholder: string;
}

export interface CalendarProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  type?: CalendarType;
  month?: number;
  year?: number;
  selectedDate?: Date | null;
  selectedRange?: CalendarRangeSelection;
  currentDate?: Date;
  showTimeSelection?: boolean;
  /**
   * Footer times, shown as `hh:mm AM`. They seed the editable Time fields
   * (defaults 10:39 PM / 10:39 PM / 09:12 AM); a new prop value replaces
   * whatever was typed. Listen with the matching `on…TimeChange`.
   */
  dateTime?: string;
  rangeStartTime?: string;
  rangeEndTime?: string;
  /**
   * Language of the calendar, `en-US` by default. Korean (`ko`, `ko-KR`) also changes the texts and shows
   * dates as `YYYY-MM-DD`; other languages keep English texts and `MM/DD/YYYY` unless `labels` is set.
   */
  locale?: string;
  /** Replaces single texts, e.g. `{ apply: 'Done' }`. */
  labels?: Partial<CalendarLabels>;
  disabledDate?: (date: Date) => boolean;
  onSelectDate?: (date: Date) => void;
  onSelectRange?: (range: CalendarRangeSelection) => void;
  onMonthChange?: (payload: CalendarMonthChangePayload) => void;
  /** A time typed in the footer, normalized to `hh:mm AM|PM`. */
  onDateTimeChange?: (time: string) => void;
  onRangeStartTimeChange?: (time: string) => void;
  onRangeEndTimeChange?: (time: string) => void;
  onApply?: () => void;
  onCancel?: () => void;
}

export type CalendarDayState = 'default' | 'hover' | 'active' | 'disabled';

export type CalendarRangeDay = 'first' | 'middle' | 'last';
