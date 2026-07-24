import { IncomeIcon, ExpenseIcon, CashbackIcon} from '../../CommonComponent/SvgIcons';
import { widgets2ChartData, widgets2ChartData2 } from './ChartData';
import { dynamicImage } from '../../CommonComponent/CommonImage';
import { UserMinus, UserPlus } from 'react-feather';

export const widgetsData = [
  {
    id: 1,
    child: [
      {
        title: 'Purchase',
        gros: '+50%',
        total: '10,000',
        color: 'secondary',
        icon: 'cart',
        circleIcon: 'halfcircle',
        grosIcon: 'up',
      },
      {
        title: 'Sales',
        gros: '+70%',
        total: '4,200',
        color: 'primary',
        icon: 'tag',
        circleIcon: 'halfcircle',
        grosIcon: 'up',
      },
    ],
  },
  {
    id: 2,
    child: [
      {
        title: 'Sales return',
        gros: '-20%',
        total: 7000,
        color: 'warning',
        icon: 'return-box',
        circleIcon: 'halfcircle',
        grosIcon: 'down',
      },
      {
        title: 'Purchase rate',
        gros: '+70%',
        total: 5700,
        color: 'success',
        icon: 'rate',
        circleIcon: 'halfcircle',
        grosIcon: 'up',
      },
    ],
  },
];

export const widgetChartData = [
  {
    id: 1,
    total: '1,80',
    title: 'Orders',
    chart: widgets2ChartData,
    chartCss: 'order-chart',
  },
  {
    id:2,
    total: '6,90',
    title: 'Profit',
    chart: widgets2ChartData2,
    chartCss: 'profit-chart',
  },
];

export const balanceCardData = [
  {
    title: 'Income',
    icon: <IncomeIcon />,
    price: '$22,678',
    gros: '+$456',
    color: 'success',
  },
  {
    title: 'Expense',
    icon: <ExpenseIcon />,
    price: '$12,057',
    gros: '+$256',
    color: 'danger',
  },
  {
    title: 'Cashback',
    icon: <CashbackIcon />,
    price: '$8,475',
  },
];

export const recentOrdersData = [
  {
    status: 'Cancelled',
    orders: '2,302',
    time: '(Last 6 Month)',
  },
  {
    status: 'Delivered',
    orders: '9,302',
    time: '(Last 6 Month)',
  },
];

export const activityData = [
  {
    title: 'Updated Product',
    date: '8th March, 2024',
    time: '1 day ago',
    description: 'Quisque a consequat ante sit amet magna...',
    color: 'primary',
  },
  {
    title: 'Tello just like your product',
    date: '15th Oct, 2024 ',
    time: 'Today',
    description: 'Quisque a consequat ante sit amet magna...',
    color: 'warning',
  },
  {
    title: 'Tello just like your product',
    date: '20th Sep, 2024',
    time: '12:00 PM',
    description: 'Quisque a consequat ante sit amet magna...',
    color: 'secondary',
  },
];
export const recentSalesData = [
  {
    image: `${dynamicImage(`dashboard/user/1.jpg`)}`,
    name: 'Jane Cooper',
    time: '10 minutes ago',
    badge: '$200.00',
  },
  {
    image: `${dynamicImage(`dashboard/user/2.jpg`)}`,
    name: 'Brooklyn Simmons',
    time: '19 minutes ago',
    badge: '$970.00',
  },
  {
    image: `${dynamicImage(`dashboard/user/3.jpg`)}`,
    name: 'Leslie Alexander',
    time: '2 hours ago',
    badge: '$300.00',
  },
  {
    image: `${dynamicImage(`dashboard/user/4.jpg`)}`,
    name: 'Travis Wright',
    time: '8 hours ago',
    badge: '$450.00',
  },
  {
    image: `${dynamicImage(`dashboard/user/5.jpg`)}`,
    name: ' Mark Green',
    time: '1 day ago',
    badge: '$768.00',
  },
];  

export const totalUserData = [
  {
    icon: <UserPlus className='font-primary' />,
    rate: '178,098',
    gros: '+30.89',
    grosIcon: 'up',
    color: 'primary',
    grosColor:'primary',
  },
  {
    icon: <UserMinus className='font-success' />,
    rate: '178,098',
    gros: '-08.89',
    grosIcon: 'down',
    color: 'success',
    grosColor: 'danger',
  },
];

export const noteLabels = [
  {
    title: 'SAAS',
    color: 'primary',
  },
  {
    title: 'E-Commerce',
    color: 'success',
  },
  {
    title: 'Crypto',
    color: 'warning',
  },
  {
    title: 'Project',
    color: 'info',
  },
  {
    title: 'NFT',
    color: 'secondary',
  },
  {
    title: '+9',
    color: 'light',
  },
];
