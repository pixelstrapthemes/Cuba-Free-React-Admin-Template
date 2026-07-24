import React from "react";
import { Breadcrumb, BreadcrumbItem, Card, CardBody, Col } from "reactstrap";
import {
  BonusUi,
  BreadcrumbTitle,
  Href,
  IconsBreadCrumbText1,
  IconsBreadCrumbTitle,
  SmallClass,
} from "../../../Constant";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const IconsBreadCrumb = () => {
  return (
    <Col sm={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={IconsBreadCrumbTitle}
          subTitle={
            <>
              {IconsBreadCrumbText1} <code>{".breadcrumb"}</code> {SmallClass}.
            </>
          }
        />
        <CardBody className="default-breadcrumb1">
          <Breadcrumb listClassName="bg-white p-l-0">
            <BreadcrumbItem>
              <a href={Href}>
                <i className="fa fa-home"></i>
              </a>
            </BreadcrumbItem>
            <BreadcrumbItem active>{BonusUi}</BreadcrumbItem>
          </Breadcrumb>
          <Breadcrumb className="p-l-0">
            <BreadcrumbItem>
              <a href={Href}>
                <i className="fa fa-home"></i>
              </a>
            </BreadcrumbItem>
            <BreadcrumbItem>{BonusUi}</BreadcrumbItem>
            <BreadcrumbItem active>{BreadcrumbTitle}</BreadcrumbItem>
          </Breadcrumb>
        </CardBody>
      </Card>
    </Col>
  );
};
export default IconsBreadCrumb;
