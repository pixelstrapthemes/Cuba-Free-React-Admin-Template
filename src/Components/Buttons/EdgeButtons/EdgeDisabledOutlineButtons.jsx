import { Add, DisabledCodeText1, DisabledCodeText2, DisabledEndText, DisabledNextText, DisabledOutlineButtonsTitle } from "../../../Constant";
import { edgeDisabledOutlineButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function EdgeDisabledOutlineButtons() {
  return (
    <CommonButtonsCard
      title={DisabledOutlineButtonsTitle}
      subTitle={<>
        {Add} <code>{DisabledCodeText1}</code> {DisabledNextText} <code>{DisabledCodeText2}</code> {DisabledEndText}
        </>}
      commonButtonsData={edgeDisabledOutlineButtonsData}
      className="btn-pill"
    />
  );
}
