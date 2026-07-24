import React from "react";
import { Col } from "reactstrap";
import CommonCreativeCard from "./CommonCreativeCard";
import {
  BorderPrimaryStateText1,
  BorderPrimaryStateTitle,
  DisabledListName,
  ForLeftBorder,
  UseTheClass,
} from "../../../Constant";
import { Image, LI, UL } from "../../../AbstractElements";
import { borderPrimaryData } from "../../../Data/BonusUiData/CreativeCardData";
import { dynamicImage } from "../../../CommonComponent/CommonImage";

const BorderPrimaryState = () => {
  return (
    <Col xxl={4} md={6}>
      <CommonCreativeCard
        cardClass="height-equal"
        headerClass="border-l-primary border-3"
        heading={BorderPrimaryStateTitle}
        paragraph={
          <>
            {UseTheClass} <code>{".b-l-*"}</code> {ForLeftBorder}{" "}
            <code>{".border-3"}</code> {BorderPrimaryStateText1}
          </>
        }
      >
        <UL className="main-list-wrapper">
          <LI className="list-group-item-action active">
            <Image
              className="rounded-circle"
              src={`${dynamicImage(`user/1.jpg`)}`}
              alt="user"
              body={true}
            />
            {DisabledListName}
          </LI>
          {borderPrimaryData.map((data) => (
            <LI className="list-group-item-action" key={data.id}>
              <Image
                className="rounded-circle"
                src={data.image}
                alt="user"
                body={true}
              />
              {data.name}
            </LI>
          ))}
        </UL>
      </CommonCreativeCard>
    </Col>
  );
};
export default BorderPrimaryState;
