import { ActiveButtonCodeText, ActiveButtonEndText, ActiveButtonsTitle, Add, } from "../../../Constant";
import { activeButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function ActiveButtons() {
  return (
    <CommonButtonsCard
      title={ActiveButtonsTitle}
      subTitle={<>
        {Add} <code>{ActiveButtonCodeText}</code> {ActiveButtonEndText}
      </>}
      commonButtonsData={activeButtonsData}
    />
  )
}
