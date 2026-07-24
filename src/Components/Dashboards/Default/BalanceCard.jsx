import React from 'react';
import { Col, Row } from 'reactstrap';
import { H6 } from '../../../AbstractElements';
import { balanceCardData } from '../../../Data/DashboardsData/DefaultData';
import { DailyDropdown } from '../../../Constant';
import DropdownCommon from '../../../CommonComponent/DropdownCommon';

const BalanceCard = () => {
   return (
     <Row className='g-sm-4 g-2'>
       {balanceCardData.map((data, i) => (
         <Col xl={12} md={4} key={i}>
           <div className='light-card balance-card widget-hover'>
             <div className='svg-box'>
               <svg className='svg-fill'>{data.icon}</svg>
             </div>
             <div>
               <span className='f-light'>{data.title}</span>
               <H6 className='mt-1 mb-0'>{data.price}</H6>
             </div>
             <div className='ms-auto text-end'>
               <DropdownCommon className='icon-dropdown' direction='start' options={DailyDropdown} btn={{ tag: 'span' }} />
               {data.gros && <span className={`font-${data.color}`}>{data.gros}</span>}
             </div>
           </div>
         </Col>
       ))}
     </Row>
   );
}
export default BalanceCard;
