import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { PrimaryText, SmallClass, TextColorPrimaryParagraph, TextColorText1, TextColorTitle } from '../../../Constant';
import { textColorData } from '../../../Data/UiKitsData/TypographyData';
import { P } from '../../../AbstractElements';

const TextColor = () => {
  return (
    <Col sm={12} xl={6}>
      <Card>
        <CommonHeaderWithPara heading={TextColorTitle} subTitle={<>{TextColorText1} <code>{'txt-*'}</code> {SmallClass}.</>} />
        <CardBody>
          <div className='d-flex flex-column gap-2'>
            <P className='txt-primary mb-0'>
              {TextColorPrimaryParagraph}<code>{PrimaryText}</code> {SmallClass}
            </P>
            {textColorData.map((data) => (
              <P key={data.id} className={`txt-${data.color} mb-0`}>
                {data.para} <code>{data.code}</code> {data.class}
              </P>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default TextColor;
