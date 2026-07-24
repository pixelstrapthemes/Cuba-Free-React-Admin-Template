import { Add, DisabledCodeText1, DisabledCodeText2, DisabledEndText, DisabledNextText, DisabledOutlineButtonsTitle } from "../../../Constant";
import { raisedDisabledOutlineButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedDisabledOutlineButtons() {
  return (
    <CommonButtonsCard
      title={DisabledOutlineButtonsTitle}
      subTitle={<>
        {Add} <code>{DisabledCodeText1}</code> {DisabledNextText} <code>{DisabledCodeText2}</code> {DisabledEndText}
        </>}
      commonButtonsData={raisedDisabledOutlineButtonsData}
      className="btn-pill"
      raised={true}
    />
  );
}
