import { Add, And, LargeButtonCodeText, OutlineCodeText, OutlineLargeButtonsTitle, OutlineLargeEndText, PillButtonCodeText } from "../../../Constant";
import { edgeOutlineLargeButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function EdgeOutlineLargeButtons() {
  return (
    <CommonButtonsCard
      title={OutlineLargeButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText}</code> <code>{OutlineCodeText}</code> {And} <code>{LargeButtonCodeText}</code> {OutlineLargeEndText}
        </>}
      commonButtonsData={edgeOutlineLargeButtonsData}
      className="btn-pill"
    />
  )
}
