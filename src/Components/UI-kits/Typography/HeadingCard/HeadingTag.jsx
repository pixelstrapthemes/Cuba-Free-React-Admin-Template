import React from 'react';
import { H1, H2, H3, H4, H5, H6 } from '../../../../AbstractElements';

const HeadingTag = () => {
   return (
     <tbody>
       <tr>
         <td><code>&lt;{'h1'}&gt;&lt;{'/h1'}&gt;</code></td>
         <td><H1 className='mb-0'>{'2.5rem'}</H1></td>
         <td>
           <H1><span>{'Heading 1 (MEGA)'}</span></H1>
         </td>
       </tr>
       <tr>
         <td><code>&lt;{'h2'}&gt;&lt;{'/h2'}&gt;</code></td>
         <td><H2 className='mb-0'>{'2rem'}</H2></td>
         <td>
           <H2><span>{'Heading 2 (XL)'}</span></H2>
         </td>
       </tr>
       <tr>
         <td><code>&lt;{'h3'}&gt;&lt;{'/h3'}&gt;</code></td>
         <td><H3 className='mb-0'>{'1.75rem'}</H3></td>
         <td>
           <H3><span>{'Heading 3 (LARGE)'}</span></H3>
         </td>
       </tr>
       <tr>
         <td><code>&lt;{'h4'}&gt;&lt;{'/h4'}&gt;</code></td>
         <td><H4 className='mb-0'>{'1.5rem'}</H4></td>
         <td>
           <H4><span>{'Heading 4 (MEDIUM)'}</span></H4>
         </td>
       </tr>
       <tr>
         <td><code>&lt;{'h5'}&gt;&lt;{'/h5'}&gt;</code></td>
         <td><H5 className='mb-0'>{'1.25rem'}</H5></td>
         <td>
           <H5><span>{'Heading 5 (SMALL)'}</span></H5>
         </td>
       </tr>
       <tr>
         <td><code>&lt;{'h6'}&gt;&lt;{'/h6'}&gt;</code></td>
         <td><H6 className='mb-0'>{'1rem'}</H6></td>
         <td className='pb-0'>
           <H6><span>{'Heading 6'}</span></H6>
         </td>
       </tr>
     </tbody>
   );
}
export default HeadingTag;
