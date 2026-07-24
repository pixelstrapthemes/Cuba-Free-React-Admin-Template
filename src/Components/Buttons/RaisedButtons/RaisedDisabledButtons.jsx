import { Add, DisabledButtonsTitle, DisabledCodeText1, DisabledCodeText2, DisabledEndText, DisabledNextText } from "../../../Constant";
import { raisedDisabledButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedDisabledButtons() {
  return (
    <CommonButtonsCard
      title={DisabledButtonsTitle}
      subTitle={<>
        {Add} <code>{DisabledCodeText1}</code> {DisabledNextText} <code>{DisabledCodeText2}</code> {DisabledEndText}
        </>}
      commonButtonsData={raisedDisabledButtonsData}
      className="btn-pill"
      raised={true}
    />
  );
}
