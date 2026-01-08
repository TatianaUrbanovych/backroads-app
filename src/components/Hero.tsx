import React, { JSX } from 'react'

const Hero = (): JSX.Element => {
  return (
    <section className="hero" id="home">
      <div className="hero-banner">
        <h1>continue exploring</h1>
        <p>
          Let your curiosity lead the way to the world's most breathtaking
          destinations. Discover paths less traveled and memories that will last
          a lifetime.
        </p>
        <a href="#tours" className="btn hero-btn">
          explore tours
        </a>
      </div>
    </section>
  )
}

export default Hero
