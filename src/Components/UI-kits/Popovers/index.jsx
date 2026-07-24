import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { PopoverTitle, UiKits } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import BasicPopover from './BasicPopover';
import PopoverDirection from './PopoverDirection';
import PopoverOffset from './PopoverOffset';


const PopoverContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={PopoverTitle} parent={UiKits} title={PopoverTitle} />
       <Container fluid>
         <Row className='popover-main'>
           <BasicPopover />
           <PopoverDirection />
           <PopoverOffset />
         </Row>
       </Container>
     </Fragment>
   );
}
export default PopoverContainer;
