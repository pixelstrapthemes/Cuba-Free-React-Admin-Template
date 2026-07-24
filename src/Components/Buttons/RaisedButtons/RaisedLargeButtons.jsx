import { Add, AirButtonCodeText, And, LargeButtonCodeText, LargeButtonsTitle, OutlineLargeEndText, PillButtonCodeText } from "../../../Constant";
import { raisedLargeButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedLargeButtons() {
  return (
    <CommonButtonsCard
      title={LargeButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText},</code> <code>{AirButtonCodeText}</code> {And} <code>{LargeButtonCodeText}</code> {OutlineLargeEndText}
      </>}
      commonButtonsData={raisedLargeButtonsData}
      className="btn-pill"
      raised={true}
    />
  )
}
