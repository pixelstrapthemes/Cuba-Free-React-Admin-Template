import { Link } from "react-router-dom";
import { Col, Row } from "reactstrap";
import SVG from "../../../../../CommonComponent/CommonSvgIcons";

export default function BookmarkList({bookmarkList}) {
  return (
    <Row>
      {bookmarkList.map((data, i) => (
          <Col xs={4} className="text-center" key={i}>
            <div className="bookmark-content">
              <div className="bookmark-icon">
                <SVG iconId={`stroke-${data.icon}`}/>
              </div>
              <Link to={data.url}><span>{data.title}</span></Link>
            </div>
          </Col>
        )
      )}
    </Row>
  );
}
