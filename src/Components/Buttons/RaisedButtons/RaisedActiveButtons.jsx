import { ActiveButtonCodeText, ActiveButtonEndText, ActiveButtonsTitle, Add } from "../../../Constant";
import { raisedActiveButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedActiveButtons() {
  return (
    <CommonButtonsCard
    title={ActiveButtonsTitle}
    subTitle={<>
      {Add} <code>{ActiveButtonCodeText}</code> {ActiveButtonEndText}
    </>}
    commonButtonsData={raisedActiveButtonsData}
    className="btn-pill"
    raised={true}
  />
  )
}
