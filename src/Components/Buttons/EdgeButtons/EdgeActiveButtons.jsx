import { ActiveButtonCodeText, ActiveButtonEndText, ActiveButtonsTitle, Add } from "../../../Constant";
import { edgeActiveButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function EdgeActiveButtons() {
  return (
    <CommonButtonsCard
      title={ActiveButtonsTitle}
      subTitle={<>
        {Add} <code>{ActiveButtonCodeText}</code> {ActiveButtonEndText}
      </>}
      commonButtonsData={edgeActiveButtonsData}
      className="btn-pill"
    />
  );
}
