import { Add, AirButtonCodeText, And, ExtraSmallButtonCodeText, ExtraSmallButtonsTitle, OutlineExtraSmallEndText, PillButtonCodeText } from "../../../Constant";
import { raisedextraSmallButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedExtraSmallButtons() {
  return (
    <CommonButtonsCard
      title={ExtraSmallButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText},</code> <code>{AirButtonCodeText}</code> {And} <code>{ExtraSmallButtonCodeText}</code> {OutlineExtraSmallEndText}
      </>}
      commonButtonsData={raisedextraSmallButtonsData}
      className="btn-pill"
      raised={true}
    />
  )
}
