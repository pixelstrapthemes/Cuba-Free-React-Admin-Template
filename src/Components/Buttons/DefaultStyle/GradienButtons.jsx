import { Add, GradienButtonsTitle, GradienCodeText, GradienEndText } from "../../../Constant";
import { gradienButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function GradienButtons() {
  return (
    <CommonButtonsCard
    title={GradienButtonsTitle}
    subTitle={<>
      {Add} <code>{GradienCodeText}</code> {GradienEndText}
    </>}
    commonButtonsData={gradienButtonsData}
    />
  )
}
