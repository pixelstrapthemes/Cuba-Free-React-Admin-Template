import { Add, AirButtonCodeText, And, BoldBorderOutlineButtonsTitle, BoldOutlineCodeText, EdgeBoldBorderEndText, PillButtonCodeText } from "../../../Constant";
import { raisedBoldOutlineButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedBoldOutlineButtons() {
  return (
    <CommonButtonsCard
      title={BoldBorderOutlineButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText},</code> <code>{AirButtonCodeText}</code> {And} <code>{BoldOutlineCodeText}</code> {EdgeBoldBorderEndText} 
      </>}
      commonButtonsData={raisedBoldOutlineButtonsData}
      className="btn-pill"
      raised={true}
    />
  );
}
