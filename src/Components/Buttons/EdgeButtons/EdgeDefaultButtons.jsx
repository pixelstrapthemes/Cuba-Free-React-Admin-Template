import React from "react";
import CommonButtonsCard from "../CommonButtonsCard";
import { Add, DefaultButtonsTitle, EdgeDefaultEndText, PillButtonCodeText } from "../../../Constant";
import { edgeDefaultButtonsData } from "../../../Data/ButtonsData/EdgeButtonsData";

export default function EdgeDefaultButtons() {
  return (
    <CommonButtonsCard
      title={DefaultButtonsTitle}
      subTitle={<>
        {Add} <code>{PillButtonCodeText}</code> {EdgeDefaultEndText}
      </>}
      commonButtonsData={edgeDefaultButtonsData}
      className="btn-pill"
      />
  );
}
