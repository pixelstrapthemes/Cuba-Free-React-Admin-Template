import { Add, ExtraSmallButtonCodeText, OutlineCodeText, OutlineExtraSmallButtonsTitle, OutlineExtraSmallEndText, OutlineSecondText } from "../../../Constant";
import { outlineExtraSmallData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function OutlineExtraSmallButtons() {
  return (
    <CommonButtonsCard
    title={OutlineExtraSmallButtonsTitle}
    subTitle={<>
      {Add} <code>{OutlineCodeText}</code> {OutlineSecondText} <code>{ExtraSmallButtonCodeText}</code> {OutlineExtraSmallEndText}
    </>}
    commonButtonsData={outlineExtraSmallData}
    />
  )
}
