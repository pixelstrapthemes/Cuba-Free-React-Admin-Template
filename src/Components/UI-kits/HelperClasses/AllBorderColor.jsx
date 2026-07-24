import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { AllBorderColorText, BorderColor, ClassForBorders, UseTheText } from '../../../Constant';
import { allBorderColorData } from '../../../Data/UiKitsData/HelperClassesData';

const AllBorderColor = () => {
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara heading={BorderColor} subTitle={<>{UseTheText} <code>{'.b-*/.b-t-*/.b-b-*/.b-l-*/.b-r-*'}</code>
            {ClassForBorders}</>} />
         <CardBody>
           <div className='gradient-border'>
             <div className='helper-common-box'>
               <div className='helper-box b-primary border fill-wrapper'> </div>
               <span>{AllBorderColorText}</span>
             </div>
             {allBorderColorData.map((data) => (
               <div className='helper-common-box' key={data.id}>
                 <div className={`helper-box b-${data.borderClass} border fill-wrapper`}> </div>
                 <span>{data.text}</span>
               </div>
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default AllBorderColor;
