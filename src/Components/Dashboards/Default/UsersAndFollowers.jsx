import React from 'react';
import { Col, Row } from 'reactstrap';
import TotalUsersCard from '../../../CommonComponent/TotalUsersCard';
import { totalUserData } from '../../../Data/DashboardsData/DefaultData';
import FollowersGrowthCard from '../../../CommonComponent/FollowersGrowthCard';

const UsersAndFollowers = () => {
   return (
     <Col xxl={4} md={6} className='box-col-6 col-ed-6'>
       <Row>
         <TotalUsersCard data={totalUserData} headerClass='card-no-border' bodyClass='pt-0'/>
         <FollowersGrowthCard bodyClass='pt-0' headerClass='card-no-border' height={200} />
       </Row>
     </Col>
   );
}
export default UsersAndFollowers;
