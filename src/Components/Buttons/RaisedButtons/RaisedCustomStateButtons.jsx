import { A, And, BtnCodeText, Button, CustomSecondText, CustomStateButtonsTitle, Elements, Input, The } from "../../../Constant";
import { edgeCustomButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";
import CommonButtonsCard from "../CommonButtonsCard";

export default function RaisedCustomStateButtons() {
  return (
    <CommonButtonsCard
      title={CustomStateButtonsTitle}
      subTitle={<>
        {The} <code>{BtnCodeText}</code> {CustomSecondText} <code>&lt;{Button}&gt;,</code> <code>&lt;{A}&gt;</code> {And} <code>&lt;{Input}&gt;</code> {Elements}
      </>}
      commonButtonsData={edgeCustomButtonsData}
      className="btn-pill"
      raised={true}
    />
  )
}
