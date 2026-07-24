import React from 'react'
import CommonButtonsCard from '../CommonButtonsCard'
import { Add, And, FlatOutlineEndText, OutlineButtonsTitle, OutlineCodeText, SquareButtonCodeText } from '../../../Constant'
import { flatOutlineButtonsData } from '../../../Data/ButtonsData/FlatButtonsData'

export default function FlatOutlineButtons() {
  return (
    <CommonButtonsCard
        title={OutlineButtonsTitle}
        subTitle={<>
          {Add} <code>{SquareButtonCodeText}</code> {And} <code>{OutlineCodeText}</code> {FlatOutlineEndText}
        </>}
        commonButtonsData={flatOutlineButtonsData}
        className='btn-square'
      />
  )
}
