import { useState, useEffect } from 'react'
import { getMonthName, getWeekDayName } from '../utils/formattedDate'
import { formattedTime } from '../utils/user-time-zone'
import '../css/Clock.css'

function Clock() {

    const [time, setTime] = useState(new Date())
    const [isTwelveHoursFormat, setIsTwelveHoursFormat] = useState(false)

    useEffect(() =>{
        const interval = setInterval(() => {
            setTime(new Date())
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    const date = new Date()
    const currentYear = date.getFullYear()
    const currentMonth = getMonthName(date)
    const currentDay = getWeekDayName(date)

    return (
        <div className='clock-container'>
            <h1>Global Clock</h1>
            <div className="clock">
                
                <div className='date'>
                    <span className='month'>{currentMonth}</span> 
                    <span className='day-and-year'>{currentDay}, {currentYear}</span>
                </div>

                <div className="time">
                    <h2>
                        {formattedTime(time, isTwelveHoursFormat)}
                    </h2>

                    <h3>Time Format</h3>
                    <input 
                        type="radio" 
                        id='twelve__hours-format' 
                        name='time-format'
                        checked={isTwelveHoursFormat === true}
                        onChange={() => setIsTwelveHoursFormat(true)}
                    />
                    <label htmlFor="twelve__hours-format">12 hours</label>

                    <input 
                        type="radio" 
                        id='twety-four__hours-format' 
                        name='time-format'
                        checked={isTwelveHoursFormat === false}
                        onChange={() => setIsTwelveHoursFormat(false)}
                    />
                    <label htmlFor="twety-four__hours-format">24 hours</label>
                </div>
            </div>
        </div>
    )
}

export default Clock
