import { Add, AirButtonCodeText, And, BtnStarCodeText, GradienButtonsTitle, GradienCodeText, GradienEndText, PillButtonCodeText } from "../../../Constant";
import { raisedGradienButtonsData } from "../../../Data/ButtonsData/RaisedButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedGradienButtons() {
  return (
    <CommonButtonsCard
      title={GradienButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText},</code><code>{AirButtonCodeText},</code><code>{BtnStarCodeText}</code> {And} 
          <code>{GradienCodeText}</code> {GradienEndText}
        </>}
      commonButtonsData={raisedGradienButtonsData}
      className="btn-pill"
      raised={true}
    />
  );
}
