import React, { Fragment } from 'react';
import { Btn, H6, Image, LI } from '../../../../AbstractElements';
import { Input, InputGroup, Media} from 'reactstrap';
import { Href } from '../../../../Constant';
import { cartHeaderData } from '../../../../Data/LayoutHeaderData/RightHeaderData/RightHeaderData';
import { X } from 'react-feather';

const CartBody = () => {
   return (
     <Fragment>
       {cartHeaderData.map((data, i) => (
         <LI key={i}>
           <Media>
             <Image src={data.image} className='img-fluid b-r-5 me-3 img-60' body={true}/>
             <Media body>
               <span>{data.body}</span>
               <div className='qty-box'>
                 <InputGroup>
                   <span className='input-group-prepend'>
                     <Btn className='quantity-left-minus'>{data.minus}</Btn>
                   </span>
                   <Input className='input-number' type='text' defaultValue='1' />
                   <span className='input-group-prepend'>
                     <Btn className='quantity-right-plus'>{data.plus}</Btn>
                   </span>
                 </InputGroup>
               </div>
               <H6 className='font-primary'>{data.amount}</H6>
             </Media>
             <div className='close-circle'>
               <a className='bg-danger' href={Href}><X/></a>
             </div>
           </Media>
         </LI>
       ))}
     </Fragment>
   );
}

export default CartBody;
