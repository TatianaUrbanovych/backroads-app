import React, { JSX } from 'react'
import Title from './Title'
import { tours } from '../utils/data'
import { generateRandomDate } from '../utils/randomDate'

const Tours = (): JSX.Element => {
  return (
    <section className="section" id="tours">
      <Title title="Featured" subTitle="tours" />
      <div className="section-center featured-center">
        {tours.map((link) => {
          const { image, title, info, location, duration, cost } = link
          return (
            <article className="tour-card">
              <div className="tour-img-container">
                <img src={image} className="tour-img" alt="" />
                <p className="tour-date">{generateRandomDate()}</p>
              </div>
              <div className="tour-info">
                <div className="tour-title">
                  <h4>{title}</h4>
                </div>
                <p>{info}</p>
                <div className="tour-footer">
                  <p>
                    <span>
                      <i className="fas fa-map"></i>
                    </span>{' '}
                    {location}
                  </p>
                  <p>{duration} days</p>
                  <p>from ${cost}</p>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Tours
