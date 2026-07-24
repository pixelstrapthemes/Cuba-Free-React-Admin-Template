import React, { Fragment, useState } from 'react';
import { Btn, ToolTip } from '../../../AbstractElements';

const CommonTooltip = ({ buttonColor, buttonClass, id, buttonTitle, toolTitle, placement }) => {
   const [tooltip, setTooltip] = useState(false);
   const toggle = () => setTooltip(!tooltip);
  return (
    <Fragment>
      <Btn color={buttonColor} className={`mb-0 me-0 ${buttonClass}`} id={`tool-${id}`}>
        {buttonTitle}
      </Btn>
      <ToolTip placement={placement} isOpen={tooltip} target={`tool-${id}`} toggle={toggle}>
        {toolTitle}
      </ToolTip>
    </Fragment>
  );
};
export default CommonTooltip;
