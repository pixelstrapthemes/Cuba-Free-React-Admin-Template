import { Add, LargeButtonCodeText, LargeButtonEndText, LargeButtonsTitle} from "../../../Constant";
import { largeButtonsData } from "../../../Data/ButtonsData/DefaultStyleData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function LargeButtons() {
  return (
    <CommonButtonsCard
      title={LargeButtonsTitle}
      subTitle={
        <>
          {Add} <code>{LargeButtonCodeText}</code> {LargeButtonEndText}
        </>
        }
      commonButtonsData={largeButtonsData}
    />  
  );
}
