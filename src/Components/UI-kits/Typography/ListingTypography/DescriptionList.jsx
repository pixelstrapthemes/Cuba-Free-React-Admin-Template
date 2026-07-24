import React, { Fragment } from 'react';
import { Col } from 'reactstrap';
import { H6 } from '../../../../AbstractElements';
import { DescriptionListItem1, DescriptionListName, DescriptionListTitle } from '../../../../Constant';
import { descriptionListData } from '../../../../Data/UiKitsData/TypographyData';

const DescriptionList = () => {
   return (
     <Col md={12} xxl={4}>
       <div className='card-wrapper border rounded-3'>
         <H6 className='sub-title fw-bold'>{DescriptionListTitle}</H6>
         <dl>
           <dt>{DescriptionListItem1}</dt>
           <dd>{DescriptionListName}</dd>
           {descriptionListData.map((data) => (
             <Fragment key={data.id}>
               <dt>{data.title}</dt>
               <dd className={data.margin ? data.margin : ''}>{data.name}</dd>
             </Fragment>
           ))}
         </dl>
       </div>
     </Col>
   );
}
export default DescriptionList;
