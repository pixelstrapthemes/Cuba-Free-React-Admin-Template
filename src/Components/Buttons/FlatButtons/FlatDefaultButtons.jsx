import React from 'react'
import CommonButtonsCard from '../CommonButtonsCard'
import { flatDefaultButtonsData } from '../../../Data/ButtonsData/FlatButtonsData'
import { Add, DefaultButtonsTitle, FlatButtonEndText, SquareButtonCodeText } from '../../../Constant'

export default function FlatDefaultButtons() {
    
  return (
    <CommonButtonsCard 
        title={DefaultButtonsTitle}
        subTitle={ <>
          {Add} <code>{SquareButtonCodeText}</code> {FlatButtonEndText}
        </>}
        commonButtonsData={flatDefaultButtonsData}
        className='btn-square'
      />
  )
}
