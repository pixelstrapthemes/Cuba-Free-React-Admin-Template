import React, { Fragment } from 'react';
import { Row } from 'reactstrap';
import { nestingData } from '../../../Data/UiKitsData/GridData';

const NestingMidColumn = () => {
   return (
     <Fragment>
       {nestingData.map((data) => (
         <div className={data.mainClass} key={data.id}>
           <div className='grid-wrapper pb-0'>
             <Row className='g-2'>
               {data.child.map((item, i) => (
                 <div className={item.colClass} key={i}>
                   <span className='border border-2'>{item.text}</span>
                 </div>
               ))}
             </Row>
           </div>
         </div>
       ))}
     </Fragment>
   );
}
export default NestingMidColumn;
