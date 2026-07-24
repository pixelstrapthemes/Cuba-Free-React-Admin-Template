import React from 'react'
import CommonButtonsCard from '../CommonButtonsCard'
import { ActiveButtonCodeText, ActiveButtonEndText, ActiveButtonsTitle, Add } from '../../../Constant'
import { flatActiveButtonsData } from '../../../Data/ButtonsData/FlatButtonsData'

export default function FlatActiveButtons() {
  return (
    <CommonButtonsCard
        title={ActiveButtonsTitle}
        subTitle={<>
          {Add} <code>{ActiveButtonCodeText}</code> {ActiveButtonEndText}
        </>}
        commonButtonsData={flatActiveButtonsData}
        className='btn-square'
      />
  )
}
