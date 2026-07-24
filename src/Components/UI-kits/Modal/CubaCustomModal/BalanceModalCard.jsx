import { Card, CardBody, Col } from 'reactstrap';
import { H5, Image,} from '../../../../AbstractElements';
import { Link } from 'react-router-dom';
import BalanceModalCardList from './BalanceModalCardList';
import { dynamicImage } from '../../../../CommonComponent/CommonImage';
import { PencilIcon } from '../../../../CommonComponent/SvgIcons';

const BalanceModalCard = () => {
   return (
     <Col xl={12}>
       <Card className='balance-box mb-0'>
         <CardBody>
           <div className='balance-profile'>
             <div className='balance-img'>
               <Image src={`${dynamicImage(`dashboard-4/user.png`)}`} alt='user vector' />
               <Link className='edit-icon' to={``}>
                 <svg><PencilIcon /></svg>
               </Link>
             </div>
             <span className='f-light d-block'>{'Your Balance'}</span>
             <H5 className='mt-1'>{'$768,987.90'}</H5>
             <BalanceModalCardList />
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default BalanceModalCard;
