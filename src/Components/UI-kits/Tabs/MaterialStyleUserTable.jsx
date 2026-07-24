import React from 'react';
import { CardBody, Table } from 'reactstrap';
import { H6 } from '../../../AbstractElements';
import { UserDetails } from '../../../Constant';

const MaterialStyleUserTable = () => {
   return (
     <CardBody className='px-0 pb-0'>
       <div className='user-header pb-2'>
         <H6 className='fw-bold'>{UserDetails}</H6>
       </div>
       <div className='user-content'>
         <div className='table-responsive'>
           <Table className='mb-0'>
             <thead>
               <tr>
                 <th scope='col'>{'#'}</th>
                 <th scope='col'>{'Name'}</th>
                 <th scope='col'>{'Country'}</th>
                 <th scope='col'>{'Contact No'}</th>
               </tr>
             </thead>
             <tbody>
               <tr>
                 <th scope='row'>{'1'}</th>
                 <td>{'Neha'}</td>
                 <td>{'India'}</td>
                 <td>{'5698741236'}</td>
               </tr>
               <tr>
                 <th scope='row'>{'2'}</th>
                 <td>{'Jacklin'}</td>
                 <td>{'Thailand'}</td>
                 <td>{'7800030320'}</td>
               </tr>
             </tbody>
           </Table>
         </div>
       </div>
     </CardBody>
   );
}
export default MaterialStyleUserTable;
