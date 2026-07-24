import React, { Fragment } from 'react';
import { AlertParaEnd, AlertParaStart, Href, PrimaryAlert, PrimaryAlertLink } from '../../../../Constant';
import { Alerts, P } from '../../../../AbstractElements';
import { leftLinkThemeData } from '../../../../Data/UiKitsData/AlertData';
import { Col } from 'reactstrap';

const LeftLinkDarkTheme = () => {
  return (
    <Col xl={6}>
      <P className='mb-0'>{PrimaryAlert}</P>
      <Alerts color='primary' className='dark'>
        <P>
          {AlertParaStart}
          <a className='alert-link text-white' href={Href}>{PrimaryAlertLink}</a>
          {AlertParaEnd}
        </P>
      </Alerts>
      {leftLinkThemeData.map((data) => (
        <Fragment key={data.id}>
          <P className='mb-0'>{data.header}</P>
          <Alerts color={data.alertColor} className='dark'>
            <P>
              {AlertParaStart}
              <a className='alert-link text-white' href={Href}>
                {data.linkText}
              </a>
              {AlertParaEnd}
            </P>
          </Alerts>
        </Fragment>
      ))}
    </Col>
  );
}
export default LeftLinkDarkTheme;
