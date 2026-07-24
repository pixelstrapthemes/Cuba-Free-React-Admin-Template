import React from 'react'
import CommonButtonsCard from '../CommonButtonsCard'
import { Add, And, ExtraSmallButtonCodeText, OutlineCodeText, OutlineExtraSmallButtonsTitle, OutlineExtraSmallEndText, SquareButtonCodeText } from '../../../Constant'
import { flatOutlineExtraSmallData } from '../../../Data/ButtonsData/FlatButtonsData'

export default function FlatOutlineExtraSmallButtons() {
  return (
    <CommonButtonsCard
      title={OutlineExtraSmallButtonsTitle}
      subTitle={<>
        {Add} <code>{SquareButtonCodeText}</code> <code>{OutlineCodeText}</code> {And} <code>{ExtraSmallButtonCodeText}</code> {OutlineExtraSmallEndText}
      </>}
      commonButtonsData={flatOutlineExtraSmallData}
      className="btn-square"
    />
  )
}
