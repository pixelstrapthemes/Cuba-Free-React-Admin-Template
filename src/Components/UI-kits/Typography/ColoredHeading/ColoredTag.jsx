import React from 'react';
import { H1, H2, H3, H4, H5, H6 } from '../../../../AbstractElements';
import { Heading1, SubHeading } from '../../../../Constant';

const ColoredTag = () => {
   return (
     <tbody>
       <tr>
         <td><code>&lt;{'h1'}&gt;&lt;{'/h1'}&gt;</code>
         </td>
         <td>
           <H1><span className='txt-primary'> {Heading1}</span> {SubHeading}
           </H1>
         </td>
       </tr>
        <tr>
         <td><code>&lt;{'h2'}&gt;&lt;{'/h2'}&gt;</code>
         </td>
         <td>
           <H2><span className='txt-secondary'> {Heading1}</span> {SubHeading}
           </H2>
         </td>
       </tr>
       <tr>
         <td><code>&lt;{'h3'}&gt;&lt;{'/h3'}&gt;</code>
         </td>
         <td>
           <H3><span className='txt-success'> {Heading1}</span> {SubHeading}
           </H3>
         </td>
       </tr>
       <tr>
         <td><code>&lt;{'h4'}&gt;&lt;{'/h4'}&gt;</code>
         </td>
         <td>
           <H4><span className='txt-info'> {Heading1}</span> {SubHeading}
           </H4>
         </td>
       </tr>
       <tr>
         <td><code>&lt;{'h5'}&gt;&lt;{'/h5'}&gt;</code>
         </td>
         <td>
           <H5><span className='txt-warning'> {Heading1}</span> {SubHeading}
           </H5>
         </td>
       </tr>
       <tr>
         <td><code>&lt;{'h6'}&gt;&lt;{'/h6'}&gt;</code>
         </td>
         <td className='pb-0' >
           <H6><span className='txt-danger'> {Heading1}</span> {SubHeading}
           </H6>
         </td>
       </tr>
     </tbody>
   );
}
export default ColoredTag;
