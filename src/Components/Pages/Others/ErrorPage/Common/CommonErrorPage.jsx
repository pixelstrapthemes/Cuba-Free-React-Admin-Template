import { Col, Container } from "reactstrap";
import { Btn, H2, Image, P } from "../../../../../AbstractElements";
import { BackToHomePage, ErrorParagraph } from "../../../../../Constant";
import { Link } from "react-router-dom";
import { dynamicImage } from "../../../../../CommonComponent/CommonImage";

export default function CommonErrorPage({color,title}) {
  return (
  <div className="page-wrapper compact-wrapper" id="pageWrapper">
    <div className="error-wrapper">
      <Container>
        <Image className="img-100" src={dynamicImage(`other-images/sad.png`)} alt="sad" body={true}/>
        <div className="error-heading">
          <H2 className={`headline font-${color}`}>{title}</H2>
        </div>
        <Col md={8} className="offset-md-2">
          <P className="sub-content">{ErrorParagraph}</P>
        </Col>
        <Link to={`${process.env.PUBLIC_URL}/dashboard/default`}>
          <Btn color={`${color}-gradien`} size='lg'>{BackToHomePage}</Btn>
        </Link>
      </Container>
    </div>
  </div>
  )
}
