import React from "react";
import { ArrowRightCircleIcon } from "../../../../CommonComponent/SvgIcons";
import { H6, P } from "../../../../AbstractElements";
import { scrollingContentData } from "../../../../Data/UiKitsData/ModalData";

const ModalWebContent = () => {
  return (
    <div className="modal-details">
      {scrollingContentData.map((data) => (
        <div className="web-content" key={data.id}>
          <H6>{data.heading}</H6>
          {data.child.map((item) => (
            <div className="d-flex" key={item.id}>
              <div className="flex-shrink-0">
                <ArrowRightCircleIcon />
              </div>
              <div className="flex-grow-1 ms-2">
                <P>{item.para}</P>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
export default ModalWebContent;
