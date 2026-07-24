import { Card, CardBody, Col } from "reactstrap";
import { Link } from "react-router-dom";
import { H5, Image } from "../../AbstractElements";
import { SVG } from "../CommonSvgIcons";
import BalanceBoxList from "./BalanceBoxList";
import { dynamicImage } from "../CommonImage";
import { YourBalance, YourBalanceRate } from "../../Constant";

export default function BalanceBoxCard({colClass,cardClass,bodyClass}) {
  return (
    <Col sm={6} className={`box-col-6 ${colClass}`}>
      <Card className={`balance-box ${cardClass?cardClass:''}`}>
        <CardBody className={bodyClass?bodyClass:''}>
        <div className='balance-profile'>
             <div className='balance-img'>
               <Image src={`${dynamicImage(`dashboard-4/user.png`)}`} alt='user vector' />
               <Link className='edit-icon' to={``}>
                 <SVG iconId='pencil'/>
               </Link>
             </div>
             <span className='f-light d-block'>{YourBalance} </span>
             <H5 className='mt-1'>{YourBalanceRate}</H5>
             <BalanceBoxList/>
        </div>
        </CardBody>
      </Card>
    </Col>
  )
}
