import { Add, OutlineCodeText, OutlineSecondText, OutlineSmallButtonsTitle, OutlineSmallEndText, SmallButtonCodeText } from "../../../Constant";
import { outlineSmallButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function OutlineSmallButtons() {
  return (
    <CommonButtonsCard
    title={OutlineSmallButtonsTitle}
    subTitle={<>
      {Add} <code>{OutlineCodeText}</code> {OutlineSecondText} <code>{SmallButtonCodeText}</code> {OutlineSmallEndText}
    </>}
    commonButtonsData={outlineSmallButtonsData}
    />
  )
}
