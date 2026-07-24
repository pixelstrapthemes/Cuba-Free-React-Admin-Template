import React from 'react'
import CommonButtonsCard from '../CommonButtonsCard'
import { Add, And, GradienButtonsTitle, GradienCodeText, GradienEndText, SquareButtonCodeText } from '../../../Constant'
import { flatGradienButtonsData } from '../../../Data/ButtonsData/FlatButtonsData'

export default function FlatGradientButtons() {
  return (
    <CommonButtonsCard
      title={GradienButtonsTitle}
      subTitle={<>
        {Add} <code>{SquareButtonCodeText}</code> {And} <code>{GradienCodeText}</code> {GradienEndText}
      </>}
      commonButtonsData={flatGradienButtonsData}
      className="btn-square"
    />
  )
}
