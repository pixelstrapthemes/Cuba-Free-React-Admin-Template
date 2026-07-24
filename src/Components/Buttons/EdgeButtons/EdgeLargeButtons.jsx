import CommonButtonsCard from "../CommonButtonsCard";
import { Add, And, LargeButtonCodeText, LargeButtonsTitle, OutlineLargeEndText, PillButtonCodeText } from "../../../Constant";
import { edgeLargeButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";

export default function EdgeLargeButtons() {
  return (
    <CommonButtonsCard
      title={LargeButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText}</code> {And} <code>{LargeButtonCodeText}</code> {OutlineLargeEndText}
      </>}
      commonButtonsData={edgeLargeButtonsData}
      className="btn-pill"
     />
  );
}
