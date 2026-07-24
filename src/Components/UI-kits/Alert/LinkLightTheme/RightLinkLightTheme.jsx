import React, { Fragment } from 'react';
import { Alerts, P } from '../../../../AbstractElements';
import { AlertParaEnd, AlertParaStart, Href } from '../../../../Constant';
import { Col } from 'reactstrap';
import { rightLightThemeData } from '../../../../Data/UiKitsData/AlertData';

const RightLinkLightTheme = () => {
  return (
    <Col xl={6}>
      {rightLightThemeData.map((data) => (
        <Fragment key={data.id}>
          <P className='mb-0'>{data.header2}</P>
          <Alerts color={`light-${data.alertColor}`}>
            <P className={`txt-${data.textColor}`}>
              {AlertParaStart}
              <a className={`alert-link txt-${data.textColor}`} href={Href}>
                {data.linkText}
              </a>
              {AlertParaEnd}
            </P>
          </Alerts>
        </Fragment>
      ))}
    </Col>
  );
};
export default RightLinkLightTheme;
