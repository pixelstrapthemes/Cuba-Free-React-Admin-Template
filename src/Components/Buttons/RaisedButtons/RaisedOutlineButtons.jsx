import { Add, AirButtonCodeText, And, EdgeOutlineEndText, OutlineButtonsTitle, OutlineCodeText, PillButtonCodeText } from "../../../Constant";
import { raisedOutlineButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedOutlineButtons() {
  return (
    <CommonButtonsCard
      title={OutlineButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText},</code> <code>{AirButtonCodeText}</code> {And} <code>{OutlineCodeText}</code> {EdgeOutlineEndText} 
      </>}
      commonButtonsData={raisedOutlineButtonsData}
      className="btn-pill"
      raised={true}
    />
  );
}
