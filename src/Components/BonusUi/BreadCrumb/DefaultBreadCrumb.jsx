import React from "react";
import { Breadcrumb, BreadcrumbItem, Card, CardBody, Col } from "reactstrap";
import {
  AlertTitle,
  DefaultBreadCrumbText,
  DefaultBreadcrumbTitle,
  Home,
  Href,
  SmallClass,
  UiKits,
} from "../../../Constant";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const DefaultBreadCrumb = () => {
  return (
    <Col sm={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={DefaultBreadcrumbTitle}
          subTitle={
            <>
              {DefaultBreadCrumbText} <code>{".breadcrumb "}</code>
              {SmallClass}.
            </>
          }
        />
        <CardBody className="default-breadcrumb1">
          <Breadcrumb>
            <BreadcrumbItem tag="a" href={Href}>
              {Home}
            </BreadcrumbItem>
            <BreadcrumbItem active>{UiKits}</BreadcrumbItem>
          </Breadcrumb>
          <Breadcrumb className="mb-0">
            <BreadcrumbItem tag="a" href={Href}>
              {Home}
            </BreadcrumbItem>
            <BreadcrumbItem tag="a" href={Href}>
              {UiKits}
            </BreadcrumbItem>
            <BreadcrumbItem tag="span" active>
              {AlertTitle}
            </BreadcrumbItem>
          </Breadcrumb>
        </CardBody>
      </Card>
    </Col>
  );
};
export default DefaultBreadCrumb;
