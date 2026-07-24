import { Breadcrumb, BreadcrumbItem, Card, CardBody, Col } from "reactstrap";
import {
  BonusUi,
  BreadcrumbTitle,
  ColoredBreadCrumbText1,
  ColoredBreadCrumbText2,
  ColoredBreadcrumbTitle,
  Home,
  Href,
} from "../../../../Constant";
import ColoredBreadCrumbList from "./ColoredBreadCrumbList";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

const ColoredBreadCrumb = () => {
  return (
    <Col sm={12}>
      <Card>
        <CommonHeaderWithPara
          heading={ColoredBreadcrumbTitle}
          subTitle={
            <>
              {ColoredBreadCrumbText1} <code>{".breadcrumb "}</code>
              {ColoredBreadCrumbText2} <code>{"[.bg-*] ."}</code>
            </>
          }
        />
        <CardBody className="common-breadcrumb">
          <Breadcrumb className="breadcrumb-colored m-b-30 bg-info">
            <BreadcrumbItem>
              <a className="fw-bold" href={Href}>
                {Home}
              </a>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <a className="fw-bold" href={Href}>
                {BonusUi}
              </a>
            </BreadcrumbItem>
            <BreadcrumbItem className="fw-bold" active>
              {BreadcrumbTitle}
            </BreadcrumbItem>
          </Breadcrumb>
          <ColoredBreadCrumbList />
        </CardBody>
      </Card>
    </Col>
  );
};
export default ColoredBreadCrumb;
