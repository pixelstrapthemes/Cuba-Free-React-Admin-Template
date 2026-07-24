import React from 'react'
import { Add, DisabledCodeText1, DisabledCodeText2, DisabledEndText, DisabledNextText, DisabledOutlineButtonsTitle} from '../../../Constant'
import { flatOutlineDisabledButtonsData } from '../../../Data/ButtonsData/FlatButtonsData'
import CommonButtonsCard from '../CommonButtonsCard'

export default function FlatDisabledOutlineButtons() {
  return (
    <CommonButtonsCard
      title={DisabledOutlineButtonsTitle}
      subTitle={<>
        {Add} <code>{DisabledCodeText1}</code> {DisabledNextText} <code>{DisabledCodeText2}</code> {DisabledEndText}
      </>}
      commonButtonsData={flatOutlineDisabledButtonsData}
      className="btn-square"
     />
  )
}
