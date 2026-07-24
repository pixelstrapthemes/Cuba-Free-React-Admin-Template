import { Add, DisabledButtonsTitle, DisabledCodeText1, DisabledCodeText2, DisabledEndText, DisabledNextText } from "../../../Constant";
import { disabledButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function DisabledButtons() {
  return (
    <CommonButtonsCard
    title={DisabledButtonsTitle}
    subTitle={<>
      {Add} <code>{DisabledCodeText1}</code> {DisabledNextText} <code>{DisabledCodeText2}</code> {DisabledEndText}
    </>}
    commonButtonsData={disabledButtonsData}
    />
  )
}
