import { Add, And, ExtraSmallButtonCodeText, ExtraSmallButtonsTitle, OutlineExtraSmallEndText, SquareButtonCodeText } from "../../../Constant";
import { flatExtraSmallButtonsData } from "../../../Data/ButtonsData/FlatButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function FlatExtraSmallButtons() {
  return (
    <CommonButtonsCard
        title={ExtraSmallButtonsTitle}
        subTitle={<>
          {Add} <code>{SquareButtonCodeText}</code> {And} <code>{ExtraSmallButtonCodeText}</code> {OutlineExtraSmallEndText}
        </>}
        commonButtonsData={flatExtraSmallButtonsData}
        className='btn-square'
      />
  )
}
