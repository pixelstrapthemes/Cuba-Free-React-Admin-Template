import CommonButtonsCard from '../CommonButtonsCard'
import { FlatDisabledButtonsData } from '../../../Data/ButtonsData/FlatButtonsData'
import { Add, DisabledButtonsTitle, DisabledCodeText1, DisabledCodeText2, DisabledEndText, DisabledNextText } from '../../../Constant'

export default function FlatDisabledButtons() {
  return (
    <CommonButtonsCard
        title={DisabledButtonsTitle}
        subTitle={<>
          {Add} <code>{DisabledCodeText1}</code> {DisabledNextText} <code>{DisabledCodeText2}</code> {DisabledEndText}
        </>}
        commonButtonsData={FlatDisabledButtonsData}
        className='btn-square'
      />
  )
}
