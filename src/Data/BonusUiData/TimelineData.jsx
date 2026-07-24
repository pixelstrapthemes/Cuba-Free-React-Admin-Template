import { dynamicImage } from "../../CommonComponent/CommonImage";

export const basicTimelineData = [
  {
    id: 2,
    color: 'secondary',
    date: '22 March 2024',
    time: '3:45 PM',
    header: 'DISCUSSION WITH MARKETING TEAM',
    paragraph: 'discussion with the marketing staff on the success of the most recent project',
  },
  {
    id: 3,
    color: 'success',
    date: '16 May 2024',
    time: '1:22 AM',
    header: 'INVEST IN A NEW HOSTING PLAN',
    paragraph: 'today at 2 pm AM, purchase a new hosting package as agreed upon with the management team.',
  },
  {
    id: 4,
    color: 'warning',
    date: '23 Nov 2024',
    time: '6:56 AM',
    header: 'DISCUSSION WITH DESIGNER TEAM',
    paragraph: 'discussion with the designer employee on the success of the most recent project.',
  },
  {
    id: 5,
    color: 'info',
    date: '12 Dec 2024',
    time: '12:05 AM',
    header: 'DISCUSSION WITH NEW THEME LAUNCH',
    paragraph: 'discussion with the how many themes made in our portfolio.',
  },
  {
    id: 6,
    color: 'danger',
    date: '02 Jan 2024',
    time: '6:56 AM',
    header: 'PURCHASE NEW CHAIRS FOR OFFICE',
    paragraph: 'online purchase new chairs for office',
  },
];

export const hoveringMeetupData = [
  {
    id: 1,
    image: `${dynamicImage(`avtar/4.jpg`)}`,
    name: 'Lillian J. Goodfellow',
    number: '239-664-7751',
  },
  {
    id: 2,
    image: `${dynamicImage(`avtar/7.jpg`)}`,
    name: 'Carolyn A. Sutton',
    number: '218-793-6609',
  },
];

export const variationTimelineData = [
  {
    id: 2,
    color: 'warning',
    date: '5th Feb, 2024',
    time: 'Today',
    title: 'Added Bew Items',
    subTitle: 'Quisque a consequat ante sit amet magna...',
    subTitleClass: 'f-light',
    image: ['1', '2', '3'],
  },
  {
    id: 3,
    color: 'secondary',
    date: '20th Sep, 2024',
    time: '12:00 PM',
    title: 'Tello just like your product',
    subTitle: 'Quisque a consequat ante sit amet magna...',
  },
];

export const horizontalTimelineData = [
  {
    id: 1,
    mainClass: 'timeline-border',
    child: [
      {
        id: 1,
        colClass: 'col-sm-6',
        color: 'primary',
        date: '1 Jan',
        header: 'Conference',
        paragraph: 'Conferences are intended to bring individuals with similar interests together to discuss problems.',
        verticalLine1: 'vertical-line',
      },
      {
        id: 2,
        colClass: 'col-sm-6',
        color: 'success',
        date: '4 Feb',
        header: 'Meet-up',
        paragraph: 'You may connect with males from all around the world using the friend-forward.',
        verticalLine1: 'vertical-line',
      },
      {
        id: 3,
        colClass: 'horizontal-timeline',
        color: 'danger',
        date: '22 March',
        header: 'Meeting',
        paragraph: 'If several languages coalesce the grammar of the resulting simple and regular social networking platform.',
        verticalLine1: 'vertical-line',
      },
    ],
  },
  {
    id: 2,
    mainClass: 'border-0',
    child: [
      {
        id: 1,
        colClass: 'col-sm-6',
        verticalLine2: 'vertical-line',
        color: 'primary',
        date: '1 Jan',
        header: 'Conference',
        paragraph: 'A gathering of two or more people to talk about issues of interest.',
      },
      {
        id: 2,
        colClass: 'col-sm-6',
        verticalLine2: 'vertical-line',
        color: 'danger',
        date: '22 March',
        header: 'Meeting',
        paragraph: 'If several languages coalesce the grammar of the resulting simple and regular social networking platform.',
      },
      {
        id: 3,
        colClass: 'horizontal-timeline',
        verticalLine2: 'vertical-line',
        color: 'warning',
        date: '7 Dec',
        header: 'Launch Theme',
        paragraph: 'Responsive Website is the approach that suggests website design and development should respond.',
      },
    ],
  },
];

export const carouselTimelineData = [
  { id: 1, image: `${dynamicImage(`banner/2.jpg`)}` },
  { id: 2, image: `${dynamicImage(`banner/1.jpg`)}` },
  { id: 3, image: `${dynamicImage(`banner/3.jpg`)}` },
];