import React from "react";
import { Add, And, OutlineCodeText, OutlineSmallButtonsTitle, OutlineSmallEndText, SmallButtonCodeText, SquareButtonCodeText } from "../../../Constant";
import CommonButtonsCard from "../CommonButtonsCard";
import { flatOutlineSmallButtonsData } from "../../../Data/ButtonsData/FlatButtonsData";

export default function FlatOutlineSmallButtons() {
  return (
    <CommonButtonsCard
      title={OutlineSmallButtonsTitle}
      subTitle={<>
        {Add} <code>{SquareButtonCodeText}</code> <code>{OutlineCodeText}</code> {And} <code>{SmallButtonCodeText}</code> {OutlineSmallEndText}
      </>}
      commonButtonsData={flatOutlineSmallButtonsData}
      className="btn-square"
     />
  );
}
