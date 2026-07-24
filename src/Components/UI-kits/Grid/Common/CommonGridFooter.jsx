import { CardFooter, Table } from 'reactstrap';

const CommonGridFooter = ({head1,head2, code, data}) => {
   return (
     <CardFooter>
       <div className='table-responsive'>
         <Table className='w-100' borderless>
           <tbody>
             <tr>
               <th>{head1}</th>
               <th>{head2}</th>
             </tr>
             <tr>
               <td>
                 <code>{code}</code>
               </td>
               <td>{data}</td>
             </tr>
           </tbody>
         </Table>
       </div>
     </CardFooter>
   );
}
export default CommonGridFooter;
