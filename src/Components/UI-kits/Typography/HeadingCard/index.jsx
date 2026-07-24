import React from 'react';
import { Card, CardBody, Col, Table } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import { Code, FontSize, Heading, Headings} from '../../../../Constant';
import HeadingTag from './HeadingTag';

const HeadingCard = () => {
  return (
    <Col xxl={6}>
      <Card className='height-equal'>
        <CommonHeaderWithPara heading={Headings} subTitle={<>All HTML Headings, <code>&lt;{"h1"}&gt;</code> through <code>&lt;{"h6"}&gt;</code>, are available</>} />
        <CardBody>
          <div className='table-responsive'>
            <Table className='mb-0 typography-table'>
              <thead>
                <tr>
                  <th className='pt-0'>{Code}</th>
                  <th className='pt-0'>{FontSize}</th>
                  <th className='pt-0'>{Heading}</th>
                </tr>
              </thead>
              <HeadingTag />
            </Table>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default HeadingCard;
