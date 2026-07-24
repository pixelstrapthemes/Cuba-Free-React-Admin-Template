import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { TypographyTitle, UiKits } from '../../../Constant';
import HeadingCard from './HeadingCard';
import ColoredHeading from './ColoredHeading';
import { Container, Row } from 'reactstrap';
import FontWeight from './FontWeight';
import ListingTypography from './ListingTypography';
import DisplayHeading from './DisplayHeading';
import InlineText from './InlineText';
import TextColor from './TextColor';
import BlockQuotesCard from './BlockQuotesCard';

const TypographyContainer = () => {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={TypographyTitle} parent={UiKits} title={TypographyTitle} />
      <Container fluid>
        <Row>
          <HeadingCard />
          <ColoredHeading />
          <FontWeight />
          <ListingTypography />
          <DisplayHeading />
          <InlineText />
          <TextColor />
          <BlockQuotesCard />
        </Row>
      </Container>
    </Fragment>
  );
};
export default TypographyContainer;
