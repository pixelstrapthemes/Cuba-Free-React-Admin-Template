import { useState } from "react";
import { ToolTip } from "../../AbstractElements";

export default function CommonButtonsToolTip({ id, toolTipText }) {
    const [tooltipOpen, setTooltipOpen] = useState(false);
    const toggle = () => setTooltipOpen(!tooltipOpen);
  
    return (
      <ToolTip isOpen={tooltipOpen} target={id} toggle={toggle}>
        {toolTipText}
      </ToolTip>
    );
}
