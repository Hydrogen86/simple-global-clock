import { useState, useEffect } from 'react'
import { images } from '../assets/images'
import { getMonthName, getWeekDayName } from '../utils/formattedDate'
import { formattedTime } from '../utils/user-time-zone'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGlobe } from '@fortawesome/free-solid-svg-icons'
import '../css/Clock.css'

function Clock() {

    const [time, setTime] = useState(new Date())
    const [isTwelveHoursFormat, setIsTwelveHoursFormat] = useState(false)
    const [image, setImage] = useState(images[0].imgBGURL)
    const [specialImg, setSpecialImg] = useState(images[0].imgURL)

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
        <div 
            className='clock-container' 
            style={{
                backgroundImage: `url(${image})`,
            }}
        >

            <div className="image__container">
                <img src={specialImg} alt="image" />
            </div>
            
            <div className="clock">

                <div className="heading">
                    <h1> <FontAwesomeIcon icon={faGlobe} className='location-icon'/> PHILIPPINES</h1>
                </div>
                
                <div className='date'>
                    <span className='month'>{currentMonth}</span> 
                    <span className='day-and-year'>{currentDay}, {currentYear}</span>
                </div>

                <div className="time">
                    <span className='current-time'>
                        {formattedTime(time, isTwelveHoursFormat)}
                    </span>

                    <h3>Time Format</h3>

                    <div className="input-field__container">
                        <div className="input-field">
                            <input 
                                type="radio" 
                                id='twelve__hours-format' 
                                name='time-format'
                                checked={isTwelveHoursFormat === true}
                                onChange={() => setIsTwelveHoursFormat(true)}
                            />
                            <label htmlFor="twelve__hours-format">AM/PM Time Format</label>
                        </div>
                        <div className="input-field">
                            <input 
                                type="radio" 
                                id='twety-four__hours-format' 
                                name='time-format'
                                checked={isTwelveHoursFormat === false}
                                onChange={() => setIsTwelveHoursFormat(false)}
                            />
                            <label htmlFor="twety-four__hours-format">Military Time Format</label>
                        </div>
                    </div>
                </div>
                <div className="country">
                    <select 
                        name="country" 
                        id="country"
                        onChange={(e) => {
                            const selectedCountry = images.find(
                                (item) => item.country === e.target.value
                            )

                            if (selectedCountry) {
                                setImage(selectedCountry.imgBGURL)
                                setSpecialImg(selectedCountry.imgURL)
                            }
                        }}
                    >
                        <option value="philippines">Select Country</option>
                        <option value="philippines">Philippines</option>
                        <option value="japan">Japan</option>
                        <option value="paris">Paris</option>
                    </select>
                </div>
            </div>
        </div>
    )
}

export default Clock
