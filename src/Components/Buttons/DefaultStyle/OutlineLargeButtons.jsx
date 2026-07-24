import { Add, LargeButtonCodeText, OutlineCodeText, OutlineLargeButtonsTitle, OutlineLargeEndText, OutlineSecondText } from "../../../Constant";
import { outlineLargeButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function OutlineLargeButtons() {
  return (
    <CommonButtonsCard
    title={OutlineLargeButtonsTitle}
    subTitle={<>
      {Add} <code>{OutlineCodeText}</code> {OutlineSecondText} <code>{LargeButtonCodeText}</code> {OutlineLargeEndText}
    </>}
    commonButtonsData={outlineLargeButtonsData}
    />
  )
}
