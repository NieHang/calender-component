import { Dayjs } from 'dayjs'
import { CalendarProps } from '.'
import { useContext } from 'react'
import LocaleContext from './LocaleContext'
import allLocales from './locale'
import cs from 'classnames'

interface MonthCalendarProps extends CalendarProps {
  curMonth: Dayjs
  selectHandler?: (date: Dayjs) => void
}

function getAllDays(date: Dayjs) {
  const startDate = date.startOf('month')
  const day = startDate.day()

  const daysInfo: Array<{ date: Dayjs; currentMonth: boolean }> = new Array(
    6 * 7
  )

  for (let i = 0; i < day; i++) {
    daysInfo[i] = {
      date: startDate.subtract(day - i, 'day'),
      currentMonth: false,
    }
  }

  for (let i = day; i < daysInfo.length; i++) {
    const calcDate = startDate.add(i - day, 'day')
    daysInfo[i] = {
      date: calcDate,
      currentMonth: calcDate.month() === date.month(),
    }
  }

  return daysInfo
}

function MonthCalendar(props: MonthCalendarProps) {
  const { value, curMonth, dateRender, dateInnerContent, selectHandler } = props

  const localeContext = useContext(LocaleContext)

  const CalendarLocale = allLocales[localeContext.locale]

  const weekList = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
  ]

  const days = getAllDays(curMonth)

  function renderDays(days: Array<{ date: Dayjs; currentMonth: boolean }>) {
    const rows = []
    for (let i = 0; i < 6; i++) {
      const row = []
      for (let j = 0; j < 7; j++) {
        const dayInfo = days[i * 7 + j]
        row[j] = (
          <div
            className={`calendar-month-body-cell ${
              dayInfo.currentMonth ? 'calendar-month-body-cell-current' : ''
            }`}
            onClick={() => selectHandler?.(dayInfo.date)}
          >
            {dateRender ? (
              dateRender(dayInfo.date)
            ) : (
              <div className="calendar-month-body-cell-date">
                <div
                  className={cs(
                    'calendar-month-body-cell-date-value',
                    value?.format('YYYY-MM-DD') ===
                      dayInfo.date.format('YYYY-MM-DD')
                      ? 'calendar-month-body-cell-date-selected'
                      : ''
                  )}
                >
                  {dayInfo.date.date()}
                </div>
                <div className="calendar-month-body-cell-date-content">
                  {dateInnerContent?.(dayInfo.date)}
                </div>
              </div>
            )}
          </div>
        )
      }
      rows.push(
        <div className="calendar-month-body-row" key={i}>
          {row}
        </div>
      )
    }

    return rows.map((row, index) => (
      <div className="calendar-month-week" key={index}>
        {row}
      </div>
    ))
  }

  return (
    <div className="calendar-month">
      <div className="calendar-month-week-list">
        {weekList.map((week) => (
          <div className="calendar-month-week-list-item">
            {CalendarLocale.week[week]}
          </div>
        ))}
      </div>
      <div className="calendar-month-body">{renderDays(days)}</div>
    </div>
  )
}

export default MonthCalendar

