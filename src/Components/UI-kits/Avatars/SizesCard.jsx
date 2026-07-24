import { Card,  CardBody,  Col } from 'reactstrap';
import { Image } from '../../../AbstractElements';
import { sizesCardData } from '../../../Data/UiKitsData/AvatarsData';
import { Sizes, SizesText1, SmallClass } from '../../../Constant';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { dynamicImage } from '../../../CommonComponent/CommonImage';

const SizesCard = () => {
   return (
     <Col xl={4} md={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={Sizes} subTitle={<>{SizesText1} <code>{'.img- * (70/80/90/100)'}</code> {SmallClass}.</>} />
         <CardBody className='avatar-showcase'>
           <div className='avatars'>
             <div className='avatar'>
               <Image className='img-100 rounded-circle' src={dynamicImage(`avtar/3.jpg`)} alt='avatar' body={true} />
             </div>
             {sizesCardData.map((data) => (
               <div className='avatar' key={data.id}>
                 <Image className={`img-${data.imageClass} rounded-circle`} src={data.image} alt='avatar' body={true} />
               </div>
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default SizesCard;
