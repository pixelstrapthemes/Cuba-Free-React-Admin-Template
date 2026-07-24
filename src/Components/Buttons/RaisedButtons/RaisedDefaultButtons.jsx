import { Add, AirButtonCodeText, And, DefaultButtonsTitle, PillButtonCodeText, RaisedDefaultEndText } from "../../../Constant";
import { raisedDefaultButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedDefaultButtons() {
  return (
    <CommonButtonsCard
      title={DefaultButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText}</code> {And} <code>{AirButtonCodeText}</code> {RaisedDefaultEndText}
      </>}
      commonButtonsData={raisedDefaultButtonsData}
      className="btn-pill"
      raised={true}
    />
  )
}
