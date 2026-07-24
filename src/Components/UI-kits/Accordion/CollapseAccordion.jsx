import React, { useState } from "react";
import { Card, CardBody, Col, Collapse } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import {
  CollapseAccordionBodyPara,
  CollapseAccordionHeader1,
  CollapseAccordionHeader2,
  CollapseAccordionTitle,
} from "../../../Constant";
import { Btn, P } from "../../../AbstractElements";

const CollapseAccordion = () => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(!open);
  return (
    <Col md={6} sm={12}>
      <Card>
        <CommonHeaderWithPara
          heading={CollapseAccordionTitle}
          subTitle={<>you can also use a link with the href attribute <code>{'(and a role="button").'}</code> In both cases, the <code>{'data-bs-toggle="collapse"'}</code> is required.</>        }
        />
        <CardBody className="collapse-accordion">
          <P className="common-flex">
            <Btn color="dark" target="collapse" onClick={toggle}>
              {CollapseAccordionHeader1}
            </Btn>
            <Btn color="dark" target="collapse" onClick={toggle}>
              {CollapseAccordionHeader2}
            </Btn>
          </P>
          <Collapse id="collapse" isOpen={open}>
            <Card className="mb-0 dark-accordion btn-dark text-white">
              <CardBody>{CollapseAccordionBodyPara}</CardBody>
            </Card>
          </Collapse>
        </CardBody>
      </Card>
    </Col>
  );
};
export default CollapseAccordion;
