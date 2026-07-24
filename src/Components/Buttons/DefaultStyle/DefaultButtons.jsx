import { DefaultButtonsTitle, DefaultSpanText } from "../../../Constant";
import CommonButtonsCard from "../CommonButtonsCard";
import { defaultButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";

export default function DefaultButtons() {
  return (
    <CommonButtonsCard
      title={DefaultButtonsTitle}
      subTitle={DefaultSpanText}
      commonButtonsData={defaultButtonsData}
    />
  );
}
