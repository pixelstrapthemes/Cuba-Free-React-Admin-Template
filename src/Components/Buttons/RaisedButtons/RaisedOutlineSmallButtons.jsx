import { Add, AirButtonCodeText, And, OutlineCodeText, OutlineSmallButtonsTitle, PillButtonCodeText, RaisedOutlineSmallEndText, SmallButtonCodeText } from "../../../Constant";
import { raisedOutlineSmallButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedOutlineSmallButtons() {
  return (
    <CommonButtonsCard
      title={OutlineSmallButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText},</code><code>{AirButtonCodeText},</code><code>{OutlineCodeText}</code> {And} <code>{SmallButtonCodeText}</code> {RaisedOutlineSmallEndText} 
      </>}
      commonButtonsData={raisedOutlineSmallButtonsData}
      className="btn-pill"
      raised={true}
    />
  );
}
