import { Add, AirButtonCodeText, And, LargeButtonCodeText, OutlineCodeText, OutlineLargeButtonsTitle, PillButtonCodeText, RaisedOutlineLargeEndText } from "../../../Constant";
import { raisedOutlineLargeButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedOutlineLargeButtons() {
  return (
    <CommonButtonsCard
      title={OutlineLargeButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText},</code><code>{AirButtonCodeText},</code><code>{OutlineCodeText}</code> {And} <code>{LargeButtonCodeText}</code> {RaisedOutlineLargeEndText} 
      </>}
      commonButtonsData={raisedOutlineLargeButtonsData}
      className="btn-pill"
      raised={true}
    />
  );
}
