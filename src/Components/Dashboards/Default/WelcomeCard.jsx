import React from 'react';
import { Card, CardBody, Col, Media } from 'reactstrap';
import { Btn, H4, Image, P } from '../../../AbstractElements';
import { WelcomeMessage, WelcomeToCuba, WhatsNew } from '../../../Constant';
import ClockBox from './ClockBox';
import { dynamicImage } from '../../../CommonComponent/CommonImage';

const WelcomeCard = () => {
   return (
     <Col xxl={4} sm={6} className='box-col-6'>
       <Card className='profile-box'>
         <CardBody>
           <Media className='media-wrapper justify-content-between'>
             <Media body>
               <div className='greeting-user'>
                 <H4 className='f-w-600'>{WelcomeToCuba}</H4>
                 <P>{WelcomeMessage}</P>
                 <div className='whatsnew-btn'>
                   <Btn className='btn-outline-white' outline={true} color='transparent'>
                     {WhatsNew}
                   </Btn>
                 </div>
               </div>
             </Media>
             <div>
               <ClockBox />
             </div>
           </Media>
           <div className='cartoon'>
             <Image src={dynamicImage(`dashboard/cartoon.svg`)} alt='cartoon'body={true} />
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default WelcomeCard;
