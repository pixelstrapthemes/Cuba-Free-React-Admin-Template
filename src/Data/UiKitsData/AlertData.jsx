import { ClockIcon, ThumbsUpIcon } from "../../CommonComponent/SvgIcons";

export const leftLinkThemeData = [
  { id: 1, header: 'Secondary Alert', alertColor: 'secondary', linkText: 'secondary alert', header2: 'Secondary Light Alert' },
  { id: 2, header: 'Success Alert', alertColor: 'success', linkText: 'success alert', header2: 'Success Light Alert' },
  { id: 3, header: 'Info Alert', alertColor: 'info', linkText: 'info alert', header2: 'Info Light Alert' },
];
export const rightLinkThemeData = [
  { id: 4, header: 'Warning Alert', alertColor: 'warning', linkText: 'warning alert', textColor: 'text-white' },
  { id: 5, header: 'Danger Alert', alertColor: 'danger', linkText: 'danger alert', textColor: 'text-white'},
  { id: 6, header: 'Light Alert', alertColor: 'light', linkText: 'light alert' },
  { id: 7, header: 'Dark Alert', alertColor: 'dark', linkText: 'dark alert', textColor: 'text-white' },
];
export const rightLightThemeData = [
  { id: 4, alertColor: 'warning', linkText: 'warning alert', header2: 'Warning Light Alert', textColor: 'warning' },
  { id: 5, alertColor: 'danger', linkText: 'danger alert', header2: 'Danger Light Alert', textColor: 'danger' },
  { id: 6, alertColor: 'light', linkText: 'light alert', header2: 'White Light Alert', textColor: 'dark' },
  { id: 7, alertColor: 'dark', linkText: 'dark alert', header2: 'Dark Light Alert', textColor: 'dark' },
];
export const additionalContentData = [
  {
    id: 1,
    alertColor: 'secondary',
    textColor: 'secondary',
    heading: 'Something went wrong! Please, chrome update.',
    para1: 'The duty of notification is imposed upon the head of the family, and also upon the medical practitioner who may be in attendance on the patient.',
    para2: 'Whenever you need to, be sure to use margin utilities to keep things nice and tidy.',
  },
  {
    id: 2,
    alertColor: 'success',
    textColor: 'success',
    heading: 'Please! Hidden cameras were not installed.',
    para1: 'Due to increasingly accessible technology, hidden cameras have grown in popularity among regular people in recent years.',
    para2: 'Consider moving clocks and plush animals from your area if you think they may be concealing cameras because they are both portable items.',
  },
];

export const outlineAlertsData = [
  {
    id: 'Alert1',
    color: 'primary',
    icon: <ClockIcon />,
    text1: 'One of',
    specialText : "YouTube's",
    text2: 'most crucial ranking factors is Watch Time.',
  },
  {
    id: 'Alert2',
    color: 'success',
    class: 'alert-icons',
    icon: <ThumbsUpIcon />,
    specialText : "Well done!",
    text2: 'You successfully read this important message.',
  },
];
export const iconAlertsData = [
  {
    id: 'Alert1',
    color: 'warning',
    icon: 'timer',
    text1: 'Your time Over after',
    specialText : 5,
    text2: 'minute',
    spanText :'Check'
  },
  {
    id: 'Alert2',
    color: 'danger',
    class: 'mb-0',
    icon: 'heart',
    text1: 'Oh snap! Change a few things up',
    specialText : "Notification check",
    spanText :'Alert'
  },
]