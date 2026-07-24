import React from 'react'
import CommonButtonsCard from '../CommonButtonsCard'
import { Add, And, LargeButtonCodeText, OutlineCodeText, OutlineLargeButtonsTitle, OutlineLargeEndText, SquareButtonCodeText } from '../../../Constant'
import { flatOutlineLargeButtonsData } from '../../../Data/ButtonsData/FlatButtonsData'

export default function FlatOutlineLargeButtons() {
  return (
    <CommonButtonsCard
        title={OutlineLargeButtonsTitle}
        subTitle={<>
          {Add} <code>{SquareButtonCodeText}</code> <code>{OutlineCodeText}</code> {And} <code>{LargeButtonCodeText}</code> {OutlineLargeEndText}
        </>}
        commonButtonsData={flatOutlineLargeButtonsData}
        className='btn-square'
      />
  )
}
