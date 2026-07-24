import { Card, CardBody, Col, Table } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { GridOptionsPara, GridOptionsTitle } from '../../../Constant';
import { gridOptionsTableHead } from '../../../Data/UiKitsData/GridData';
import { P } from '../../../AbstractElements';
import GridOptionsTable from './GridOptionsTable';

const GridOptions = () => {
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara heading={GridOptionsTitle} subTitle={GridOptionsPara} />
         <CardBody>
             <Table bordered striped responsive>
               <thead>
                 <tr>
                   <th></th>
                   {gridOptionsTableHead.map((item) => (
                     <th className='text-center' key={item.id}>
                       <P>{item.para}</P>
                       <small className={item.smallClass ? item.smallClass : ''}>{item.smallText}</small>
                     </th>
                   ))}
                 </tr>
               </thead>
               <GridOptionsTable />
             </Table>
         </CardBody>
       </Card>
     </Col>
   );
}
export default GridOptions;
