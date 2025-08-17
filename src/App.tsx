import dayjs from 'dayjs'
import Calendar from './Calendar'

function App() {
  return (
    <div className="App">
      <Calendar value={dayjs()} />
    </div>
  )
}

export default App

