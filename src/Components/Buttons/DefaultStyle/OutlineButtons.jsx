import { Add, OutlineButtonEndText, OutlineButtonsTitle, OutlineCodeText } from "../../../Constant";
import { outlineButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function OutlineButtons() {
  return (
    <CommonButtonsCard
    title={OutlineButtonsTitle}
    subTitle={<>
      {Add} <code>{OutlineCodeText}</code> {OutlineButtonEndText}
    </>}
    commonButtonsData={outlineButtonsData}
    />
  )
}
