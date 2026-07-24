import { Add, DisabledCodeText1, DisabledCodeText2, DisabledEndText, DisabledNextText, DisabledOutlineButtonsTitle } from "../../../Constant";
import { disabledOutlineButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function DisabledOutlineButtons() {
  return (
    <CommonButtonsCard
    title={DisabledOutlineButtonsTitle}
    subTitle={<>
      {Add} <code>{DisabledCodeText1}</code> {DisabledNextText} <code>{DisabledCodeText2}</code> {DisabledEndText}
    </>}
    commonButtonsData={disabledOutlineButtonsData}
    />
  )
}
