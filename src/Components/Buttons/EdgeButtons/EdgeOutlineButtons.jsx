import { Add, And, EdgeOutlineEndText, OutlineButtonsTitle, OutlineCodeText, PillButtonCodeText } from "../../../Constant";
import { edgeOutlineButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function EdgeOutlineButtons() {
  return (
    <CommonButtonsCard
      title={OutlineButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText}</code> {And} <code>{OutlineCodeText}</code> {EdgeOutlineEndText}
        </>}
      commonButtonsData={edgeOutlineButtonsData}
      className="btn-pill"
    />
  )
}
