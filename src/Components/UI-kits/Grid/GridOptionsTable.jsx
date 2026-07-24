import React from 'react';
import { ClassPrefix, ColumnOrdering, GridBehavior, GutterWidth, GutterWidthText, HorizontalPara, HorizontalTimes, MaxContainerWidth, Nestable, NoneAuto, Offsets, Yes } from '../../../Constant';

const GridOptionsTable = () => {
   return (
     <tbody>
       <tr>
         <th className='text-nowrap' scope='row'>
           {GridBehavior}
         </th>
         <td>{HorizontalTimes}</td>
         <td colSpan={5}>{HorizontalPara}</td>
       </tr>
       <tr>
         <th className='text-nowrap' scope='row'>
           {MaxContainerWidth}
         </th>
         <td>{NoneAuto}</td>
         <td>{'540px'}</td>
         <td>{'720px'}</td>
         <td>{'960px'}</td>
         <td>{'1140px'}</td>
         <td>{'1320px'}</td>
       </tr>
       <tr>
         <th className='text-nowrap' scope='row'>
           {ClassPrefix}
         </th>
         <td><code>{'.col-'}</code></td>
         <td><code>{'.col-sm-'}</code></td>
         <td><code>{'.col-md-'}</code></td>
         <td><code>{'.col-lg-'}</code></td>
         <td><code>{'.col-xl-'}</code></td>
         <td><code>{'.col-xxl-'}</code></td>
       </tr>
       <tr>
         <th className='text-nowrap' scope='row'>
           {'# of columns'}
         </th>
         <td colSpan={6}>{'12'}</td>
       </tr>
       <tr>
         <th className='text-nowrap' scope='row'>
           {GutterWidth}
         </th>
         <td colSpan={6}>{GutterWidthText}</td>
       </tr>
       <tr>
         <th className='text-nowrap' scope='row'>
           {Nestable}
         </th>
         <td colSpan={6}>{Yes}</td>
       </tr>
       <tr>
         <th className='text-nowrap' scope='row'>
           {Offsets}
         </th>
         <td colSpan={6}>{Yes}</td>
       </tr>
       <tr>
         <th className='text-nowrap' scope='row'>
           {ColumnOrdering}
         </th>
         <td colSpan={6}>{Yes}</td>
       </tr>
     </tbody>
   );
}
export default GridOptionsTable;
