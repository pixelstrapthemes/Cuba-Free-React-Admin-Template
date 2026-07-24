import React from "react";
import { Col, Form, Input, Label } from "reactstrap";
import CommonCreativeCard from "./CommonCreativeCard";
import {
  BorderRightText1,
  BorderRightTitle,
  EmailAddress,
  UseTheClass,
} from "../../../Constant";
import { P } from "../../../AbstractElements";

const BorderRight = () => {
  return (
    <Col sm={12} md={6}>
      <CommonCreativeCard
        headerClass="border-r-secondary"
        heading={BorderRightTitle}
        paragraph={
          <>
            {UseTheClass} <code>{".b-r-* "}</code>
            {BorderRightText1}
          </>
        }
      >
        <P>
          {
            "Us Technology offers web & mobile development solutions for all industry verticals.Include a short form using fields that'll help your business understand who's contacting them."
          }
        </P>
        <Form>
          <Label>{EmailAddress}</Label>
          <Input type="email" placeholder="youremail@gmail.com" />
        </Form>
      </CommonCreativeCard>
    </Col>
  );
};
export default BorderRight;
