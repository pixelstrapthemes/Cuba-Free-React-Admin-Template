import { Add, And, LargeButtonCodeText, LargeButtonsTitle, OutlineLargeEndText, SquareButtonCodeText } from "../../../Constant";
import { flatLargeButtonsData } from "../../../Data/ButtonsData/FlatButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function FlatLargeButtons() {
  return (
    <CommonButtonsCard
        title={LargeButtonsTitle}
        subTitle={ <>
          {Add} <code>{SquareButtonCodeText}</code> {And} <code>{LargeButtonCodeText}</code> {OutlineLargeEndText}
        </>}
        commonButtonsData={flatLargeButtonsData}
        className='btn-square'
      />
  )
}
