import { Card, CardBody, Col } from "reactstrap";
import { And, Grouping, GroupingText1 } from "../../../Constant";
import { Image, LI, UL } from "../../../AbstractElements";
import { groupingCardData } from "../../../Data/UiKitsData/AvatarsData";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const GroupingCard = () => {
  return (
    <Col xl={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={Grouping}
          subTitle={
            <>
              {GroupingText1} <code>{".img-* (40/50/60/80/100)"}</code>
              {And} <code>{".b-r-* (8/30/35)"}</code>.
            </>
          }
        />
        <CardBody className="avatar-showcase">
          <div className="avatars">
            {groupingCardData.map((data) => (
              <div
                className="customers d-inline-block avatar-group"
                key={data.id}
              >
                <UL className="simple-list flex-row">
                  {data.child.map((item, i) => (
                    <LI className="d-inline-block" key={i}>
                      <Image
                        className={`img-${item.imageClass} b-r-${item.border} ${
                          item.roundClass ? item.roundClass : ""
                        }`}
                        src={item.image}
                        alt="avatar"
                        body={true}
                      />
                    </LI>
                  ))}
                </UL>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default GroupingCard;
