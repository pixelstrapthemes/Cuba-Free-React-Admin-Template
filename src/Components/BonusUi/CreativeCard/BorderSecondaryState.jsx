import React from "react";
import { Col } from "reactstrap";
import CommonCreativeCard from "./CommonCreativeCard";
import {
  BorderPrimaryStateText1,
  BorderSecondaryStateTitle,
  ForLeftBorder,
  Freelance,
  NumberedBadgeListName,
  UseTheClass,
} from "../../../Constant";
import { Badges, LI, OL } from "../../../AbstractElements";
import { numberedBadgeListData } from "../../../Data/UiKitsData/ListsData";

const BorderSecondaryState = () => {
  return (
    <Col xxl={4} md={6}>
      <CommonCreativeCard
        cardClass="height-equal"
        bodyClass="scroll-demo"
        headerClass="border-l-secondary border-2"
        heading={BorderSecondaryStateTitle}
        paragraph={
          <>
            {UseTheClass} <code>{".b-l-*"}</code> {ForLeftBorder}{" "}
            <code>{".border-3"}</code> {BorderPrimaryStateText1}
          </>
        }
      >
        <OL className="list-group list-group-numbered scroll-rtl main-list-wrapper">
          <LI className="d-flex align-items-start flex-wrap">
            <div className="ms-2 me-auto">{NumberedBadgeListName}</div>
            <Badges color="warning" className="rounded-pill p-2">
              {Freelance}
            </Badges>
          </LI>
          {numberedBadgeListData.map((list) => (
            <LI key={list.id} className="d-flex align-items-start flex-wrap">
              <div className="ms-2 me-auto">{list.name}</div>
              <Badges color={list.color} className="rounded-pill p-2">
                {list.text}
              </Badges>
            </LI>
          ))}
        </OL>
      </CommonCreativeCard>
    </Col>
  );
};
export default BorderSecondaryState;
