import { Add, AirButtonCodeText, And, ExtraSmallButtonCodeText, OutlineCodeText, OutlineExtraSmallButtonsTitle, PillButtonCodeText, RaisedOutlineExtraSmallEndText } from "../../../Constant";
import { raisedOutlineExtraSmallData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedOutlineExtraSmallButtons() {
  return (
    <CommonButtonsCard
      title={OutlineExtraSmallButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText},</code><code>{AirButtonCodeText},</code><code>{OutlineCodeText}</code> {And} <code>{ExtraSmallButtonCodeText}</code> {RaisedOutlineExtraSmallEndText} 
      </>}
      commonButtonsData={raisedOutlineExtraSmallData}
      className="btn-pill"
      raised={true}
    />
  );
}
