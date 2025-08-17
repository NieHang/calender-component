import dayjs, { Dayjs } from 'dayjs'
import './index.scss'
import MonthCalendar from './MonthCalendar'
import Header from './Header'
import { CSSProperties, ReactNode, useState } from 'react'
import cs from 'classnames'
import LocaleContext from './LocaleContext'
import { useControllableValue } from 'ahooks'
export interface CalendarProps {
  value?: Dayjs
  defaultValue?: Dayjs
  style?: CSSProperties
  className?: string | string[]
  dateRender?: (currentDate: Dayjs) => ReactNode
  dateInnerContent?: (currentDate: Dayjs) => ReactNode
  locale?: string
  onChange?: (date: Dayjs) => void
}

function Calendar(props: CalendarProps) {
  const {
    value,
    style,
    className,
    dateRender,
    dateInnerContent,
    locale,
    onChange,
  } = props

  const [curValue, setCurValue] = useControllableValue<Dayjs>(props, {
    defaultValue: dayjs(),
  })

  const [curMonth, setCurMonth] = useState<Dayjs>(curValue)

  const classNames = cs('calendar', className)

  function changeDate(date: Dayjs) {
    setCurValue(date)
    setCurMonth(date)
    onChange?.(date)
  }

  function selectHandler(date: Dayjs) {
    changeDate(date)
  }

  function prevMonthHandler() {
    setCurMonth(curMonth.subtract(1, 'month'))
  }

  function nextMonthHandler() {
    setCurMonth(curMonth.add(1, 'month'))
  }

  function todayHandler() {
    const date = dayjs(Date.now())
    changeDate(date)
  }

  return (
    <LocaleContext.Provider
      value={{
        locale: locale || navigator.language,
      }}
    >
      <div className={classNames} style={style}>
        <Header
          curMonth={curMonth}
          prevMonthHandler={prevMonthHandler}
          nextMonthHandler={nextMonthHandler}
          todayHandler={todayHandler}
        />
        <MonthCalendar
          {...props}
          value={curValue}
          curMonth={curMonth}
          selectHandler={selectHandler}
        />
      </div>
    </LocaleContext.Provider>
  )
}

export default Calendar

