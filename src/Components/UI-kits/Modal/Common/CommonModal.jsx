import {Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import { Btn } from '../../../../AbstractElements';
import { Close, SaveChanges } from '../../../../Constant';

const CommonModal = ({ modalClass, isOpen, toggler, headerClass,center, title, children, bodyClass, modalFooter }) => {
  return (
    <Modal className={modalClass} isOpen={isOpen} toggle={toggler} centered={center}>
      {title && <ModalHeader headerClass={headerClass} toggle={toggler}>
        {title}
      </ModalHeader>}
      <ModalBody className={bodyClass}>{children}</ModalBody>
      {modalFooter ? (
        <ModalFooter>
          <Btn color='secondary' onClick={toggler}>
            {Close}
          </Btn>
          <Btn color='primary' onClick={toggler}>
            {SaveChanges}
          </Btn>
        </ModalFooter>
      ) : (
        ''
      )}
    </Modal>
  );
};
export default CommonModal;
