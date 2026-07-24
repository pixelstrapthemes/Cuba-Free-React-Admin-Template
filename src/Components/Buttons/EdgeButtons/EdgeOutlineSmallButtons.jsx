import { Add, And, OutlineCodeText, OutlineSmallButtonsTitle, OutlineSmallEndText, PillButtonCodeText, SmallButtonCodeText } from "../../../Constant";
import { edgeOutlineSmallButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function EdgeOutlineSmallButtons() {
  return (
    <CommonButtonsCard
      title={OutlineSmallButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText}</code> <code>{OutlineCodeText}</code> {And} <code>{SmallButtonCodeText}</code> {OutlineSmallEndText}
        </>}
      commonButtonsData={edgeOutlineSmallButtonsData}
      className="btn-pill"
    />
  );
}
