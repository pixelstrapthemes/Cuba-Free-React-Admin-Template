import { Add, And, OutlineSmallEndText, PillButtonCodeText, SmallButtonCodeText, SmallButtonsTitle } from "../../../Constant";
import { edgeSmallButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function EdgeSmallButtons() {
  return (
    <CommonButtonsCard
      title={SmallButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText}</code> {And} <code>{SmallButtonCodeText}</code> {OutlineSmallEndText}
      </>}
      commonButtonsData={edgeSmallButtonsData}
      className="btn-pill"
    />
  )
}
