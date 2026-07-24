import { Add, And, BoldBorderOutlineButtonsTitle, BoldOutlineCodeText, FlatBoldOutlineEndText, SquareButtonCodeText } from "../../../Constant";
import { flatBoldOutlineButtonsData } from "../../../Data/ButtonsData/FlatButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function FlatBoldBorderOutlineButtons() {
  return (
    <CommonButtonsCard
        title={BoldBorderOutlineButtonsTitle}
        subTitle={<>
          {Add} <code>{SquareButtonCodeText}</code> {And} <code>{BoldOutlineCodeText}</code> {FlatBoldOutlineEndText}
        </>}
        commonButtonsData={flatBoldOutlineButtonsData}
        className='btn-square'
      />
  )
}
