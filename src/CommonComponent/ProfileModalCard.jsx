import { Card, CardBody, Col } from 'reactstrap';
import { Link } from 'react-router-dom';
import { H5, Image, LI, UL } from '../AbstractElements';
import { dynamicImage } from './CommonImage';
import { BrooklynSimmons, BrooklynSimmonsEmail, Followers, Following, Posts } from '../Constant';
import SVG from './CommonSvgIcons';

const ProfileModalCard = ({colClass,cardClass}) => {
   return (
     <Col xl={12} className={colClass?colClass:''} >
       <Card className={`social-profile ${cardClass?cardClass:''}`}>
         <CardBody>
           <div className='social-img-wrap'>
             <div className='social-img'>
               <Image src={`${dynamicImage(`dashboard-5/profile.png`)}`} alt='profile' />
             </div>
             <div className='edit-icon'>
               <SVG iconId='profile-check' />
             </div>
           </div>
           <div className='social-details'>
             <H5 className='mb-1'>
               <Link to={``}>{BrooklynSimmons}</Link>
             </H5>
             <span className='f-light'>{BrooklynSimmonsEmail}</span>
             <UL className='social-follow simple-list flex-row justify-content-evenly'>
               <LI>
                 <H5 className='mb-0'>{'1,908'}</H5>
                 <span className='f-light'>{Posts}</span>
               </LI>
               <LI>
                 <H5 className='mb-0'>{'34.0k'}</H5>
                 <span className='f-light'>{Followers}</span>
               </LI>
               <LI>
                 <H5 className='mb-0'>{'897'}</H5>
                 <span className='f-light'>{Following}</span>
               </LI>
             </UL>
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default ProfileModalCard;
