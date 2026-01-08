import React, { JSX } from 'react'
import about from '../images/about.jpeg'
import Title from './Title'

const About = (): JSX.Element => {
  return (
    <section className="section" id="about">
      <Title title="About" subTitle="Us" />
      <div className="section-center about-center">
        <div className="about-img">
          <img src={about} className="about-photo" alt="awesome beach" />
        </div>
        <article className="about-info">
          <h3>explore the difference</h3>
          <p>
            We believe that travel is more than just visiting a place; it is
            about immersing yourself in new cultures and connecting with the
            world around you. Our team meticulously curates every itinerary to
            ensure a seamless and authentic experience.
          </p>
          <p>
            From the initial planning stages to your return home, we are
            dedicated to providing exceptional service and exclusive access to
            hidden gems. Leave the details to us, and focus entirely on enjoying
            the journey of a lifetime.
          </p>
          <a href="#tours" className="btn">
            read more
          </a>
        </article>
      </div>
    </section>
  )
}

export default About
