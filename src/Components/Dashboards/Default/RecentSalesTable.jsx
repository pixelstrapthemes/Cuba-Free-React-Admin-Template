import React from 'react';
import { recentSalesData } from '../../../Data/DashboardsData/DefaultData';
import { Link } from 'react-router-dom';
import { Table } from 'reactstrap';
import { Image, P } from '../../../AbstractElements';

const RecentSalesTable = () => {
   return (
     <div className='appointment-table table-responsive'>
       <Table borderless responsive>
         <tbody>
           {recentSalesData.map((data, i) => (
             <tr key={i}>
               <td>
                 <Image className='img-fluid img-40 rounded-circle' src={data.image} alt='user' />
               </td>
               <td className='img-content-box'>
                 <Link className='d-block f-w-500' to={``}>
                   {data.name}
                 </Link>
                 <span className='f-light'>{data.time}</span>
               </td>
               <td className='text-end'>
                 <P className='m-0 font-success'>{data.badge}</P>
               </td>
             </tr>
           ))}
         </tbody>
       </Table>
     </div>
   );
}
export default RecentSalesTable;
