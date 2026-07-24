import { Add, DisabledButtonsTitle, DisabledCodeText1, DisabledCodeText2, DisabledEndText, DisabledNextText } from "../../../Constant";
import { edgeDisabledButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function EdgeDisabledButtons() {
  return (
    <CommonButtonsCard
      title={DisabledButtonsTitle}
      subTitle={<>
        {Add} <code>{DisabledCodeText1}</code> {DisabledNextText} <code>{DisabledCodeText2}</code> {DisabledEndText}
        </>}
      commonButtonsData={edgeDisabledButtonsData}
      className="btn-pill"
    />
  )
}
