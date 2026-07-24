import { Add, And, ExtraSmallButtonCodeText, OutlineCodeText, OutlineExtraSmallButtonsTitle, OutlineExtraSmallEndText, PillButtonCodeText } from "../../../Constant";
import { edgeOutlineExtraSmallData } from "../../../Data/ButtonsData/EdgeButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function EdgeOutlineExtraSmallButtons() {
  return (
    <CommonButtonsCard
      title={OutlineExtraSmallButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText}</code> <code>{OutlineCodeText}</code> {And} <code>{ExtraSmallButtonCodeText}</code> {OutlineExtraSmallEndText}
        </>}
      commonButtonsData={edgeOutlineExtraSmallData}
      className="btn-pill"
    />
  );
}
