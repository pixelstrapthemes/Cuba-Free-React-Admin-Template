
import { FiFileText, FiMail, FiSettings, FiUser } from 'react-icons/fi';
import { dynamicImage } from '../../../CommonComponent/CommonImage';

// admin data
export const adminData = [
  {
    icon: <FiUser />,
    link: 'applications/users/user-profile',
    text: 'ACCOUNT',
  },
  {
    icon: <FiMail />,
    link: 'applications/email/letter-box',
    text: 'INBOX',
  },
  {
    icon: <FiFileText />,
    link: 'applications/to-do',
    text: 'TASKBOARD',
  },
  {
    icon: <FiSettings />,
    link: 'applications/users/edit-profile',
    text: 'SETTINGS',
  },
];

//cart data
export const cartHeaderData = [
  {
    image: `${dynamicImage(`other-images/cart-img.jpg`)}`,
    body: 'Furniture Chair for Home',
    minus: '-',
    plus: '+',
    amount: '$500',
  },
  {
    image: `${dynamicImage(`other-images/cart-img.jpg`)}`,
    body: 'Furniture Chair for Home',
    minus: '-',
    plus: '+',
    amount: '$500.00',
  },
];

//notify data
export const notifyData = [
    {
      status: 'Delivery processing',
      time: '10 min',
      titleFont: 'font-danger',
      statusColor: 'b-l-primary border-4',
    },
    {
      status: 'Order Complete',
      time: '1 hr',
      titleFont: 'font-success',
      statusColor: 'b-l-success border-4',
    },
    {
      status: 'Tickets Generated',
      time: '3 hr',
      titleFont: 'font-secondary',
      statusColor: 'b-l-secondary border-4',
    },
    {
      status: 'Delivery Complete',
      time: '6 hr',
      titleFont: 'font-warning',
      statusColor: 'b-l-warning border-4',
    },
    {
      checkText: 'CHECK ALL',
    },
  ];
  