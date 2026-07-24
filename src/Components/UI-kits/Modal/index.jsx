import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { ModalTitle, UiKits } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import BasicModal from './BasicModal';
import SizesModal from './SizesModal';
import FullScreenModal from './FullScreenModal';
import CenteredModal from './CenteredModal';
import ToggleBetweenModal from './ToggleBetweenModal/index';
import StaticBackdropModal from './StaticBackdropModal';
import CubaCustomModal from './CubaCustomModal';

const ModalContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={ModalTitle} parent={UiKits} title={ModalTitle} />
       <Container fluid>
         <Row>
           <BasicModal />
           <SizesModal />
           <FullScreenModal />
           <CenteredModal />
           <ToggleBetweenModal />
           <StaticBackdropModal />
           <CubaCustomModal />
         </Row>
       </Container>
     </Fragment>
   );
}
export default ModalContainer;
