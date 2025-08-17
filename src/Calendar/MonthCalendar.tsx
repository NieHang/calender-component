import dayjs, { Dayjs } from 'dayjs'
import { CalendarProps } from '.'

interface MonthCalendarProps extends CalendarProps {}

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
    const calcDate = startDate.add(day + i, 'day')
    daysInfo[i] = {
      date: calcDate,
      currentMonth: calcDate.month() === date.month(),
    }
  }

  return daysInfo
}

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
        >
          {dayInfo.date.date()}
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

function MonthCalendar(props: MonthCalendarProps) {
  const weekList = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const days = getAllDays(props.value)
  return (
    <div className="calendar-month">
      <div className="calendar-month-week-list">
        {weekList.map((week) => (
          <div className="calendar-month-week-list-item">{week}</div>
        ))}
      </div>
      <div className="calendar-month-body">{renderDays(days)}</div>
    </div>
  )
}

export default MonthCalendar

