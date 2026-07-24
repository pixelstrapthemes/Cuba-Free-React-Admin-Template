import React from "react";
import { Col } from "reactstrap";
import CommonCreativeCard from "./CommonCreativeCard";
import {
  BorderPrimaryStateText1,
  BorderWarningStateTitle,
  ForLeftBorder,
  ListsWithNumbersItem1,
  UseTheClass,
} from "../../../Constant";
import { LI, OL } from "../../../AbstractElements";
import { listWithNumbersData } from "../../../Data/UiKitsData/ListsData";

const BorderWarningState = () => {
  return (
    <Col xxl={4} md={6}>
      <CommonCreativeCard
        cardClass="height-equal"
        headerClass="border-l-warning border-3"
        heading={BorderWarningStateTitle}
        paragraph={
          <>
            {UseTheClass} <code>{".b-l-*"}</code> {ForLeftBorder}{" "}
            <code>{".border-3"}</code> {BorderPrimaryStateText1}
          </>
        }
      >
        <OL className="list-group list-group-numbered main-list-wrapper">
          <LI className="txt-primary fw-bold">{ListsWithNumbersItem1}</LI>
          {listWithNumbersData.map((data) => (
            <LI className={`txt-${data.color} fw-bold`} key={data.id}>
              {data.text}
            </LI>
          ))}
        </OL>
      </CommonCreativeCard>
    </Col>
  );
};
export default BorderWarningState;
