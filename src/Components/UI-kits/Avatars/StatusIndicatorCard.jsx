import { Card, CardBody, Col } from "reactstrap";
import { StatusEndText, StatusIndicator, Using } from "../../../Constant";
import { statusCardData } from "../../../Data/UiKitsData/AvatarsData";
import { Image } from "../../../AbstractElements";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { dynamicImage } from "../../../CommonComponent/CommonImage";

const StatusIndicatorCard = () => {
  return (
    <Col xl={4} md={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={StatusIndicator}
          subTitle={
            <>
              {Using} <code> {".status-* (online/offline/dnd)"}</code>
              {StatusEndText}
            </>
          }
        />
        <CardBody className="avatar-showcase">
          <div className="avatars">
            <div className="avatar">
              <Image
                className="img-100 rounded-circle"
                src={dynamicImage(`user/1.jpg`)}
                alt="avatar"
                body={true}
              />
              <div className="status bg-success"></div>
            </div>
            {statusCardData.map((data) => (
              <div className="avatar" key={data.id}>
                <Image
                  className={`img-${data.imageClass} rounded-circle`}
                  src={data.image}
                  alt="avatar"
                  body={true}
                />
                <div className={`status bg-${data.statusClass}`}></div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default StatusIndicatorCard;
