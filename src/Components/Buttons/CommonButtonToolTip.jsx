import { useState } from "react";
import { ToolTip } from "../../AbstractElements";

const CommonButtonsToolTip = ({ id, toolTipText }) => {
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const toggle = () => setTooltipOpen(!tooltipOpen);

  return (
    <ToolTip isOpen={tooltipOpen} target={id} toggle={toggle}>
      {toolTipText}
    </ToolTip>
  );
};

export default CommonButtonsToolTip;
