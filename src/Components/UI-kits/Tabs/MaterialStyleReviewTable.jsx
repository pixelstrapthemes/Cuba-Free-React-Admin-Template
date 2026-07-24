import React from 'react';
import { CardBody, Table } from 'reactstrap';
import { H6 } from '../../../AbstractElements';
import { Review } from '../../../Constant';

const MaterialStyleReviewTable = () => {
   return (
     <CardBody className='px-0 pb-0'>
       <div className='user-header pb-2'>
         <H6 className='fw-bold'>{Review}</H6>
       </div>
       <div className='user-content'>
         <div className='table-responsive'>
           <Table className='mb-0'>
             <thead>
               <tr>
                 <th scope='col'>{'#'}</th>
                 <th scope='col'>{'Name'}</th>
                 <th scope='col'>{'Country'}</th>
                 <th scope='col'>{'Rating'}</th>
               </tr>
             </thead>
             <tbody>
               <tr>
                 <th scope='row'>{'1'}</th>
                 <td>{'Neha'}</td>
                 <td>{'India'} </td>
                 <td>
                   <i className='ico-color icofont icofont-star'></i>
                   <i className='ico-color icofont icofont-star'></i>
                   <i className='ico-color icofont icofont-star'></i>
                   <i className='ico-color icofont icofont-star'></i>
                 </td>
               </tr>
               <tr>
                 <th scope='row'>{'2'}</th>
                 <td>{'Irfan'}</td>
                 <td>{'India'}</td>
                 <td>
                   <i className='ico-color icofont icofont-star'></i>
                   <i className='ico-color icofont icofont-star'></i>
                   <i className='ico-color icofont icofont-star'></i>
                 </td>
               </tr>
             </tbody>
           </Table>
         </div>
       </div>
     </CardBody>
   );
}
export default MaterialStyleReviewTable;
