import Btn from '../Button';
import React from 'react';
import { Alert } from 'reactstrap';

const Alerts = (props) => {
  const { children = '', btn='', closeBtn = '', divCls = '', btnContent = ''} = props;
  return (
    <Alert {...props}>
      {children}
      {closeBtn ? (
        <Btn {...btn}>
          <span className={divCls} dangerouslySetInnerHTML={{ __html: btnContent }} />
        </Btn>
      ) : (
        ''
      )}
    </Alert>
  );
};
export default Alerts;
