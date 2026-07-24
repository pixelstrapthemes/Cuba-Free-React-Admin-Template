import { Add, And, GradienButtonsTitle, GradienCodeText, GradienEndText, PillButtonCodeText } from "../../../Constant";
import { edgeGradienButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function EdgeGradienButtons() {
  return (
    <CommonButtonsCard
      title={GradienButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText}</code> {And} <code>{GradienCodeText}</code> {GradienEndText}
        </>}
      commonButtonsData={edgeGradienButtonsData}
      className="btn-pill"
    />
  );
}
