import { Card, CardBody } from "reactstrap";
import { SVG } from "./CommonSvgIcons";
import { H4 } from "../AbstractElements";

export default function Widgets1Cards({ item }) {
  return (
    <Card className="widget-1">
      <CardBody>
        <div className="widget-content">
          <div className={`widget-round ${item.color}`}>
            <div className="bg-round">
              <SVG className="svg-fill" iconId={item.icon} />
              <SVG className="half-circle svg-fill" iconId={item.circleIcon} />
            </div>
          </div>
          <div>
            <H4>{item.total}</H4>
            <span className="f-light">{item.title}</span>
          </div>
        </div>
        <div className={`font-${item.color} f-w-500`}>
          <i className={`icon-arrow-${item.grosIcon} icon-rotate me-1`}></i>
          <span>{item.gros}</span>
        </div>
      </CardBody>
    </Card>
  );
}
