import { Add, ExtraSmallButtonCodeText, ExtraSmallButtonEndText, ExtraSmallButtonsTitle } from "../../../Constant";
import { extraSmallButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function ExtraSmallButtons() {
  return (
    <CommonButtonsCard
    title={ExtraSmallButtonsTitle}
    subTitle={<>
      {Add} <code>{ExtraSmallButtonCodeText}</code> {ExtraSmallButtonEndText}
    </>}
    commonButtonsData={extraSmallButtonsData}
    />
  )
}
