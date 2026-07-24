import React, { useState } from "react";
import { Card, CardBody, Col, Collapse, Row } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import {
  MultipleCollapseAccordionTitle,
  ToggleBothElement,
  TogglePara1,
  TogglePara2,
} from "../../../Constant";
import { Btn } from "../../../AbstractElements";
import { multipleCollapseData } from "../../../Data/UiKitsData/AccordionData";

const MultipleCollapseAccordion = () => {
  const value = [1, 2];
  const [open, setOpen] = useState({ collapse1: false, collapse2: false });
  const toggleCollapse = (collapseId) =>
    setOpen((prevState) => ({
      ...prevState,
      [collapseId]: !prevState[collapseId],
    }));

  const handleToggleBothClick = () => {
    setOpen((prevState) => ({
      collapse1: !prevState.collapse1,
      collapse2: !prevState.collapse2,
    }));
  };
  return (
    <Col sm={12}>
      <Card className="multiple-accordion">
        <CommonHeaderWithPara
          heading={MultipleCollapseAccordionTitle}
          subTitle={<>A <code>&lt;{"button"}&gt;</code> or <code>&lt;{"a"}&gt;</code> can show and hide multiple elements by referencing them with a selector in its href or data-bs-target attribute.</>}
        />
        <CardBody>
          <div className="common-flex">
            {multipleCollapseData.map((item) => (
              <Btn
                key={item.id}
                color={item.color}
                onClick={() => toggleCollapse(item.id)}
                target={item.id}
              >
                {item.text}
              </Btn>
            ))}
            <Btn color="success" onClick={handleToggleBothClick}>
              {ToggleBothElement}
            </Btn>
          </div>
          <Row>
            {value.map((index) => (
              <Col xl={6} key={index}>
                <Collapse
                  className={`multi-collapse dark-accordion ${
                    open[`collapse${index}`] ? "show" : ""
                  }`}
                  isOpen={open[`collapse${index}`]}
                  id={`collapse${index}`}
                >
                  <Card
                    className={`mt-3 mb-0 collapse-wrapper accordion-light-${
                      index === 1 ? "primary" : "warning"
                    }`}
                  >
                    <CardBody>
                      {index === 1 ? TogglePara1 : TogglePara2}
                    </CardBody>
                  </Card>
                </Collapse>
              </Col>
            ))}
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default MultipleCollapseAccordion;
