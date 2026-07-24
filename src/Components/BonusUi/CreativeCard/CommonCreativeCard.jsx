import React from 'react';
import { Card, CardBody, CardHeader } from 'reactstrap';
import { H4, P } from '../../../AbstractElements';

const CommonCreativeCard = ({ cardClass, headerClass, heading, paragraph,bodyClass, children }) => {
  return (
    <Card className={cardClass}>
      <CardHeader className={headerClass}>
        <H4>{heading}</H4>
        <P className='mt-1 f-m-light'>{paragraph}</P>
      </CardHeader>
      <CardBody className={bodyClass}>{children}</CardBody>
    </Card>
  );
};
export default CommonCreativeCard;
