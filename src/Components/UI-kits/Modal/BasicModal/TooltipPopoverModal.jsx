import React, { Fragment, useState } from "react";
import { Btn, H5, P, ToolTip } from "../../../../AbstractElements";
import {
  AnchorNextText,
  And,
  Button,
  ButtonNextText,
  Href,
  PopoverModalHead,
  ThatLink,
  This,
  ThisLink,
  TooltipPopoverModalTitle,
  TooltipText,
  TooltipTitle,
  TooltipsAndPopovers,
  TooltipsModalHead,
} from "../../../../Constant";
import CommonModal from "../Common/CommonModal";

const TooltipPopoverModal = () => {
  const [state, setState] = useState({
    modal: false,
    tooltipButton: false,
    tooltipLink1: false,
    tooltipLink2: false,
  });
  const toggle = (key) => {
    setState((prevState) => ({ ...prevState, [key]: !prevState[key] }));
  };
  const toggleModal = () => toggle("modal");
  const toggleButton = () => toggle("tooltipButton");
  const toggleLink1 = () => toggle("tooltipLink1");
  const toggleLink2 = () => toggle("tooltipLink2");
  return (
    <Fragment>
      <Btn color="info" onClick={toggleModal}>
        {TooltipsAndPopovers}
      </Btn>
      <CommonModal
        toggler={toggleModal}
        isOpen={state.modal}
        title={TooltipPopoverModalTitle}
        modalFooter={true}
      >
        <H5>{PopoverModalHead}</H5>
        <P className="mt-2">
          {This}
          <Btn color="success popover-test" id="Button1">
            {Button}
          </Btn>
          {ButtonNextText}
          <ToolTip
            placement="top"
            isOpen={state.tooltipButton}
            target="Button1"
            toggle={toggleButton}
          >
            {TooltipTitle}
          </ToolTip>
        </P>
        <hr />
        <H5>{TooltipsModalHead}</H5>
        <P className="mt-2">
          <a
            className="tooltip-test text-info"
            href={Href}
            id="TooltipLink1"
            onClick={toggleLink1}
          >
            {ThisLink}
          </a>
          {And}&nbsp;
          <ToolTip
            placement="top"
            isOpen={state.tooltipLink1}
            target="TooltipLink1"
            toggle={toggleLink1}
          >
            {TooltipText}
          </ToolTip>
          <a
            class="tooltip-test text-info"
            href={Href}
            title="Tooltip"
            id="TooltipLink2"
            onClick={toggleLink2}
          >
            {ThatLink}
          </a>
          {AnchorNextText}
          <ToolTip
            placement="top"
            isOpen={state.tooltipLink2}
            target="TooltipLink2"
            toggle={toggleLink2}
          >
            {TooltipText}
          </ToolTip>
        </P>
      </CommonModal>
    </Fragment>
  );
};
export default TooltipPopoverModal;
