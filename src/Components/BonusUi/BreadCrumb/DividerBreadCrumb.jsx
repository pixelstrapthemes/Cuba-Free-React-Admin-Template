import React from "react";
import { Breadcrumb, BreadcrumbItem, Card, CardBody, Col } from "reactstrap";
import {
  DefaultBreadCrumbText,
  DividerBreadcrumbTitle,
  Home,
  Href,
  ProgressTitle,
  SmallClass,
  UiKits,
} from "../../../Constant";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const DividerBreadCrumb = () => {
  return (
    <Col sm={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={DividerBreadcrumbTitle}
          subTitle={
            <>
              {DefaultBreadCrumbText} <code>{".breadcrumb "}</code>
              {SmallClass}.
            </>
          }
        />
        <CardBody className="default-breadcrumb1">
          <Breadcrumb className="breadcrumb-icon">
            <BreadcrumbItem tag="a" href={Href}>
              {Home}
            </BreadcrumbItem>
            <BreadcrumbItem tag="span" active>
              {UiKits}
            </BreadcrumbItem>
          </Breadcrumb>
          <Breadcrumb className="breadcrumb-icon">
            <BreadcrumbItem tag="a" href={Href}>
              {Home}
            </BreadcrumbItem>
            <BreadcrumbItem tag="a" href={Href}>
              {UiKits}
            </BreadcrumbItem>
            <BreadcrumbItem tag="span" active>
              {ProgressTitle}
            </BreadcrumbItem>
          </Breadcrumb>
        </CardBody>
      </Card>
    </Col>
  );
};
export default DividerBreadCrumb;
