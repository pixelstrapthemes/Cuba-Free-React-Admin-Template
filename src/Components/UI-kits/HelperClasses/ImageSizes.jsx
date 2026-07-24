import { Fragment } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { And, ImageSizesText1, ImagesSizes } from '../../../Constant';
import { Image } from '../../../AbstractElements';
import { imageSizesData } from '../../../Data/UiKitsData/HelperClassesData';
import { dynamicImage } from '../../../CommonComponent/CommonImage';

const ImageSizes = () => {
   return (
     <Col xl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={ImagesSizes} subTitle={<>{ImageSizesText1} <code>{'.img-*'}</code> {And} <code>{'.img-h-*'}</code>.</>} />
         <CardBody>
           <div className='gradient-border gap-3'>
             <Image className='img-30 img-h-30' src={`${dynamicImage(`blog/comment.jpg`)}`} alt='image-size' />
             {imageSizesData.map((data) => (
               <Fragment key={data.id}>
                 <Image className={`img-${data.imageClass} img-h-${data.imageClass}`} src={data.image} alt='image-size-40' />
               </Fragment>
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default ImageSizes;
