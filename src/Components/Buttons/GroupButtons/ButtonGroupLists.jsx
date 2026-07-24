import { BasicButtonGroupTitle } from "../../../Constant";
import { basicButtonGroupData } from "../../../Data/ButtonsData/ButtonGroupData";
import CommonButtonGroup from "./CommonButtonGroup";

export default function ButtonGroupLists() {
  return (
        <CommonButtonGroup
         title={BasicButtonGroupTitle}
         commonButtonsData={basicButtonGroupData}
          midFill={true}
          leftFill={true}
          rightFill={true}
        />
    )
}
