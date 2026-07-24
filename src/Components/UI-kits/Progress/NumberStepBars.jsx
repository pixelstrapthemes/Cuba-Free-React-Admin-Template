import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { NUmberStepBarTitle } from "../../../Constant";
import { Btn, ProgressBar } from "../../../AbstractElements";

const NumberStepBars = () => {
  return (
    <Col xl={6}>
      <Card>
        <CommonHeaderWithPara
          heading={NUmberStepBarTitle}
          subTitle={<>Use the <code>{".position-absolute"}</code> to set progress numbers steps.</>}
        />
        <CardBody>
          <div className="position-relative m-3 progress-number progress-num-wrapper">
            <ProgressBar className="progress-wrapper" value="50" />
            <Btn
              color="primary"
              className="position-absolute top-0 start-0 translate-middle btn-sm rounded-circle"
            >
              {"1"}
            </Btn>
            <Btn
              color="primary"
              className="position-absolute top-0 start-50 translate-middle btn-sm rounded-circle"
            >
              {"2"}
            </Btn>
            <Btn
              color="none"
              className="progress-btn position-absolute top-0 start-100 translate-middle btn-sm rounded-circle"
            >
              {"3"}
            </Btn>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default NumberStepBars;
