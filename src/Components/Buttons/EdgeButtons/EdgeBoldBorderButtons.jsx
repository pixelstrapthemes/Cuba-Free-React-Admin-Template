import { Add, And, BoldBorderOutlineButtonsTitle, BoldOutlineCodeText, EdgeBoldBorderEndText, PillButtonCodeText } from "../../../Constant";
import { edgeBoldOutlineButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function EdgeBoldBorderButtons() {
  return (
    <CommonButtonsCard
      title={BoldBorderOutlineButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText}</code> {And} <code>{BoldOutlineCodeText}</code> {EdgeBoldBorderEndText}
        </>}
      commonButtonsData={edgeBoldOutlineButtonsData}
      className="btn-pill"
    />
  );
}
