import React from 'react'
import "../src/WeatherForecast.css"

export default function WeatherForecast({day, conditions, time, img, imgAlt}) {
  return (
    <div className="weather">
        <h2>{day}</h2>
            <img src={img} alt={imgAlt} />
            <p><span>conditions: </span>{conditions}</p>
            <p><span>time: </span>{time}</p>
        </div>
  )
}
