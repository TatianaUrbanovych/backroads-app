import React, { JSX } from 'react'
import TitleSetup from '../models/TitleSetup'

const Title = ({ title, subTitle }: TitleSetup): JSX.Element => {
  return (
    <div className="section-title">
      <h2>
        {title} <span>{subTitle}</span>
      </h2>
    </div>
  )
}

export default Title
