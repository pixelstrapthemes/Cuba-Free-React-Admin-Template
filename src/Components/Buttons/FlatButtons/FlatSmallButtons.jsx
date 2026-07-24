import CommonButtonsCard from '../CommonButtonsCard'
import { Add, And, OutlineSmallEndText, SmallButtonCodeText, SmallButtonsTitle, SquareButtonCodeText } from '../../../Constant'
import { flatSmallButtonsData } from '../../../Data/ButtonsData/FlatButtonsData'

export default function FlatSmallButtons() {
  return (
    <CommonButtonsCard
        title={SmallButtonsTitle}
        subTitle={<>
          {Add} <code>{SquareButtonCodeText}</code> {And} <code>{SmallButtonCodeText}</code> {OutlineSmallEndText}
        </>}
        commonButtonsData={flatSmallButtonsData}
        className='btn-square'
      />
  )
}
