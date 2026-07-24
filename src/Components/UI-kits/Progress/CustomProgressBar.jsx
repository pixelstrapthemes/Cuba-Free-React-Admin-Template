import React, { Fragment } from "react";
import { Card, CardBody, Col, Row } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import {
  CustomBarsTitle,
  CustomHeader1,
} from "../../../Constant";
import { H6, ProgressBar } from "../../../AbstractElements";
import { customBarsData } from "../../../Data/UiKitsData/ProgressData";

const CustomProgressBar = () => {
  return (
    <Card>
      <CommonHeaderWithPara
        heading={CustomBarsTitle}
        subTitle={<>Use the <code>{".progress-bar-animated"}</code> and <code>{".progress-bar-striped"}</code> to animate the stripes right to left.</>      }
      />
      <CardBody className="progress-showcase custom-striped-progress">
        <Row>
          <Col>
            <H6 className="mb-2">{CustomHeader1}</H6>
            <ProgressBar className="mb-4 text-center" animated />
            {customBarsData.map((data) => (
              <Fragment key={data.id}>
                <H6 className="mb-2">{data.heading}</H6>
                <ProgressBar
                  className="mb-4 text-center"
                  value={data.value}
                  color={data.color}
                  animated
                >
                  {data.text}
                </ProgressBar>
              </Fragment>
            ))}
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};
export default CustomProgressBar;
