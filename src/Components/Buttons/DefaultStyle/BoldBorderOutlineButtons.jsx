import { Add, BoldBorderOutlineButtonsTitle, BoldOutlineCodeText, BoldOutlineEndText } from "../../../Constant";
import { boldOutlineButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function BoldBorderOutlineButtons() {
  return (
    <CommonButtonsCard
    title={BoldBorderOutlineButtonsTitle}
    subTitle={<>
      {Add} <code>{BoldOutlineCodeText}</code> {BoldOutlineEndText}
    </>}
    commonButtonsData={boldOutlineButtonsData}
    />
  )
}
