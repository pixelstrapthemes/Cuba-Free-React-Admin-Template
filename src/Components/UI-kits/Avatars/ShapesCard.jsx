import { Image } from '../../../AbstractElements';
import { Card, CardBody, Col } from 'reactstrap';
import { Shapes, ShapesEndText, UsingThe } from '../../../Constant';
import { shapesCardData } from '../../../Data/UiKitsData/AvatarsData';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { dynamicImage } from '../../../CommonComponent/CommonImage';

const ShapesCard = () => {
   return (
     <Col xl={4} md={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={Shapes} subTitle={<>{UsingThe} <code>{'.b-r-* (8/30/35/25)'}</code> {ShapesEndText}</>} />
         <CardBody className='avatar-showcase'>
           <div className='avatars'>
             <div className='avatar'>
               <Image className='img-100 b-r-8' src={dynamicImage(`avtar/4.jpg`)} alt='avatar' body={true} />
             </div>
             {shapesCardData.map((data) => (
               <div className='avatar' key={data.id}>
                 <Image className={`img-${data.imageClass} b-r-${data.border} ${data.roundClass ? data.roundClass : ''}`} src={data.image} alt='avatar' body={true} />
               </div>
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default ShapesCard;
