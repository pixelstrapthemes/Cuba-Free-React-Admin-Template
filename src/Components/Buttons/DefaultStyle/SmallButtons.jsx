import { Add, SmallButtonCodeText, SmallButtonEndText, SmallButtonsTitle } from "../../../Constant";
import { smallButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function SmallButtons() {
  return (
    <CommonButtonsCard
    title={SmallButtonsTitle}
    subTitle={ <>
      {Add} <code>{SmallButtonCodeText}</code> {SmallButtonEndText}
    </>}
    commonButtonsData={smallButtonsData}
    />
  )
}
