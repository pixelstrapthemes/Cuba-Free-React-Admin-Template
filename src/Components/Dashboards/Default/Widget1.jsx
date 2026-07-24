import { Col, Row } from 'reactstrap';
import { widgetsData } from '../../../Data/DashboardsData/DefaultData';
import Widgets1Cards from '../../../CommonComponent/Widgets1Cards';

const Widget1 = () => {
   return (
     <>
       {widgetsData.map((data, i) => (
         <Col xxl='auto' xl={3} sm={6} className='box-col-6' key={i}>
           <Row>
              {data.child.map((item, i) => (
                <Col xl={12} key={i}>
                 <Widgets1Cards item={item}/>
                </Col>
               ))}
           </Row>
         </Col>
       ))}
     </>
   );
}
export default Widget1;
