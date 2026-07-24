import { Add, AirButtonCodeText, And, OutlineSmallEndText, PillButtonCodeText, SmallButtonCodeText, SmallButtonsTitle } from "../../../Constant";
import { raisedSmallButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedSmallButtons() {
  return (
    <CommonButtonsCard
      title={SmallButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText},</code> <code>{AirButtonCodeText}</code> {And} <code>{SmallButtonCodeText}</code> {OutlineSmallEndText}
      </>}
      commonButtonsData={raisedSmallButtonsData}
      className="btn-pill"
      raised={true}
    />
  )
}
