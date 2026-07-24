import React from 'react';
import { noteLabels } from '../../../Data/DashboardsData/DefaultData';
import { Budget, BudgetRate, Inprogress, NoteContent } from '../../../Constant';
import { Badges, H5, LI, P, UL } from '../../../AbstractElements';
import CustomersList from '../../../CommonComponent/CustomersList';

const PaperNoteContent = () => {
   return (
     <div className='note-content mt-sm-4 mt-2'>
       <P>{NoteContent}</P>
       <div className='note-labels'>
         <UL className='simple-list flex-row'>
           {noteLabels.map((data, i) => (
             <LI key={i}>
               <Badges color={`light-${data.color}`} className={`badge-light-${data.color}`}>
                 {data.title}
               </Badges>
             </LI>
           ))}
         </UL>
         <div className='last-label'>
           <Badges color='light-success' className='badge-light-success'>
             {Inprogress}
           </Badges>
         </div>
       </div>
       <div className='mt-sm-4 mt-2 user-details'>
         <CustomersList />
         <div className='d-flex align-items-center'>
           <H5 className='mb-0 font-primary f-18 me-1'>{BudgetRate}</H5>
           <span className='f-light f-w-500'>{Budget}</span>
         </div>
       </div>
     </div>
   );
}
export default PaperNoteContent;
