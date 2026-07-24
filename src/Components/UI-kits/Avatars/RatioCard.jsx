import { Image } from '../../../AbstractElements';
import { Card, CardBody, Col } from 'reactstrap';
import { And, Ratio, RatioText1, SmallClass } from '../../../Constant';
import { ratioCardData } from '../../../Data/UiKitsData/AvatarsData';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { dynamicImage } from '../../../CommonComponent/CommonImage';

const RatioCard = () => {
   return (
     <Col md={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={Ratio} subTitle={<>{RatioText1} <code>{'.ratio'}</code> {And} 
            <code> {'img-* (50/70/80/90/100)'}</code> {SmallClass}. </>} />
         <CardBody className='avatar-showcase'>
           <div className='avatars'>
             <div className='avatar ratio'>
               <Image className='b-r-8 img-100' src={dynamicImage(`avtar/11.jpg`)} alt='avatar' body={true} />
             </div>
             {ratioCardData.map((data) => (
               <div className='avatar ratio' key={data.id}>
                 <Image className={`b-r-8 img-${data.imageClass}`} src={data.image} alt='avatar' body={true} />
               </div>
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default RatioCard;
