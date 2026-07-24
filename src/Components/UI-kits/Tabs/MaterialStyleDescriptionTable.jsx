import React from 'react';
import { CardBody, Table } from 'reactstrap';
import { Description, Interest, SalaryExpected, SalaryRate, SalaryRate2, Technology, UXDesigner, UXDesignerList, WebDesigner, WebDesignerList } from '../../../Constant';
import { H6 } from '../../../AbstractElements';

const MaterialStyleDescriptionTable = () => {
   return (
     <CardBody className='px-0 pb-0'>
       <div className='user-header pb-2'>
         <H6 className='fw-bold'>{Description}</H6>
       </div>
       <div className='user-content'>
         <div className='table-responsive'>
           <Table className='mb-0'>
             <thead>
               <tr>
                 <th scope='col'>{Technology}</th>
                 <th scope='col'>{Interest} </th>
                 <th scope='col'>{SalaryExpected}</th>
               </tr>
             </thead>
             <tbody>
               <tr>
                 <td>{WebDesigner}</td>
                 <td>{WebDesignerList}</td>
                 <td>{SalaryRate}</td>
               </tr>
               <tr>
                 <td>{UXDesigner}</td>
                 <td>{UXDesignerList}</td>
                 <td>{SalaryRate2}</td>
               </tr>
             </tbody>
           </Table>
         </div>
       </div>
     </CardBody>
   );
}
export default MaterialStyleDescriptionTable;
