import { dynamicImage } from "../../CommonComponent/CommonImage";

export const contextualClassesData = [
  { id: 1, text1: 'This is Secondary bg you can use ', emText: '.list-light-secondary', text2: 'class', color: 'secondary' },
  { id: 2, text1: 'This is Success bg you can use ', emText: '.list-light-success', text2: 'class', color: 'success' },
  { id: 3, text1: 'This is Danger bg you can use ', emText: '.list-light-danger', text2: 'class', color: 'danger' },
  { id: 4, text1: 'This is Warning bg you can use ', emText: '.list-light-warning', text2: 'class', color: 'warning' },
  { id: 5, text1: 'This is Info bg you can use ', emText: '.list-light-info', text2: 'class', color: 'info' },
  { id: 6, text1: 'This is White bg you can use ', emText: '.list-light-white', text2: 'class', color: 'white' },
  { id: 7, text1: 'This is White bg you can use ', emText: '.list-light-dark', text2: 'class', color: 'dark' },
];

export const horizontalListsData = [
  {
    id: 2,
    size: 'md',
    padding: 'pb-2',
    lists: [
      { id: 1, color: 'border-left-secondary', text: 'Basic table' },
      { id: 2, text: 'Sizing table' },
      { id: 3, text: 'Border table' },
      { id: 4, text: 'Basic inputs' },
      { id: 5, text: 'Form validations' },
    ],
  },
  {
    id: 3,
    size: 'lg',
    padding: 'pb-2',
    lists: [
      { id: 1, color: 'border-left-warning', text: 'Flat style' },
      { id: 2, text: 'Edge style' },
      { id: 3, text: 'Button group' },
      { id: 4, text: 'Rating' },
      { id: 5, text: 'Crypto' },
    ],
  },
  {
    id: 4,
    size: 'xl',
    padding: 'pb-2',
    lists: [
      { id: 1, color: 'border-left-success', text: 'Blog' },
      { id: 2, text: 'Blog details' },
      { id: 3, text: 'Blog single' },
      { id: 4, text: 'Order history' },
    ],
  },
  {
    id: 5,
    size: 'xxl',
    lists: [
      { id: 1, color: 'border-left-info', text: 'Gallery grid' },
      { id: 2, text: 'Gallery desc' },
      { id: 3, text: 'Masonry Desc' },
    ],
  },
];

export const customContentListData = [
  {
    id: 2,
    image: `${dynamicImage(`user/3.png`)}`,
    name: 'Gabrielle Fahey',
    email: 'GabrielleFahey@dayrep.com',
    time: '10 days ago',
    para: "Your aim with this blog is to advertise yourself and your services in blog design. That means it's vital to create content about just that: blog design. Anything else on your page may act as a distraction to your potential customers, and you don't want that!",
    followers: '100 Followers',
  },
  {
    id: 3,
    image: `${dynamicImage(`user/2.jpg`)}`,
    name: 'Lucinda Moseley',
    email: 'LucindaMoseley@teleworm.us',
    time: '3 days ago',
    para: 'People who are looking to hire a web designer may not know what to look out for. This will give you a chance to prove your trustworthiness by providing potential customers with advice and will let you sell your services by highlighting their best qualities.',
    followers: '23M Followers',
  },
];
export const listWithNumbersData = [
  { id: 2, color: 'danger', text: 'Solve your problem with us' },
  { id: 3, color: 'success', text: 'Certified Professionals' },
  { id: 4, color: 'warning', text: 'Growth-Driven' },
];

export const javaScriptBehaviorTabTitles = [
   {id: 2, title: 'Profile'}, 
   {id: 3, title:  'Contact Us'}, 
   {id: 4, title: 'Settings'}
];
export const javaScriptHomeData = [
  {
    id: 1,
    image: `${dynamicImage(`blog/img.png`)}`,
    para: 'We provide end to end digital solutions, right from designing your website/application development: Domain, Web Hosting, Email Hosting Registration, Search Engine Optimization and other Internet Marketing, Renewal of Services timely and effectively.',
    class: 'mb-xl-0 mb-sm-4',
  },
  {
    id: 2,
    image: `${dynamicImage(`blog/blog.jpg`)}`,
    para: "When someone visits your homepage, your design should inspire them to stay. Therefore, your value proposition should be established on the homepage for visitors to select to stay on your website.Building trust, expressing value, and guiding visitors to the next step all depend on a page's design.",
    class: 'mb-0',
  },
];
export const javaScriptSettingsData = [
  { id: 1, strongText: 'Available pages in Theme:' },
  { id: 2, text: '--> Typography: Typography is the art of arranging letters and text in a way that makes the copy legible, clear, and visually appealing to the reader.' },
  { id: 3, text: '--> Tooltip: A tooltip is a brief, informative message that appears when a user interacts with an element in a graphical user interface (GUI).' },
];

export const numberedBadgeListData = [
  { id: 2, name: 'Lola Stanford', color: 'danger', text: 'Issue' },
  { id: 3, name: 'Caitlin Coungeau', color: 'primary', text: 'Social' },
  { id: 4, name: 'Graciela W. McClaran', color: 'danger', text: 'Issue' },
];

export const disabledListData = [
  { id: 2, name: 'Gloria D. Acheson', image: `${dynamicImage(`user/3.png`)}`, class: 'list-hover-primary' },
  { id: 3, name: 'Sharon C. Obrien', image: `${dynamicImage(`user/2.jpg`)}`, class: 'disabled' },
  { id: 4, name: 'Bryan A. Owens', image: `${dynamicImage(`user/5.jpg`)}`, class: 'disabled' },
];

export const scrollableListData = [
  {
    id: 2,
    image: `${dynamicImage(`user/10.jpg`)}`,
    name: 'Gabrielle Fahey',
    email: 'GabrielleFahey@dayrep.com',
    time: '10 days ago',
  },
  {
    id: 3,
    image: `${dynamicImage(`user/2.jpg`)}`,
    name: 'Lucinda Moseley',
    email: 'LucindaMoseley@teleworm.us',
    time: '3 days ago',
  },
  {
    id: 4,
    image: `${dynamicImage(`user/12.png`)}`,
    name: 'Francis K. Henriques',
    email: 'FrancisKHenriques@teleworm.us',
    time: '2 days ago',
  },
  {
    id: 5,
    image: `${dynamicImage(`user/14.png`)}`,
    name: 'Jose A. Seay',
    email: 'GabrielleFahey@dayrep.com',
    time: '15 days ago',
  },
  {
    id: 6,
    image: `${dynamicImage(`user/3.jpg`)}`,
    name: 'Phil F. Cunningham',
    email: 'PhilFCunningham@dayrep.com',
    time: '6 days ago',
  },
  {
    id: 7,
    image: `${dynamicImage(`user/7.jpg`)}`,
    name: 'Richard E. Johnson',
    email: 'RichardEJohnson@teleworm.us',
    time: '20 days ago',
  },
  {
    id: 8,
    image: `${dynamicImage(`user/2.png`)}`,
    name: 'Lawrence L. Nash',
    email: 'LawrenceLNash@jourrapide.com',
    time: '8 days ago',
  },
];

export const listWithCheckboxData = [
  { id: 2, color: 'secondary', label: 'Auto Update' },
  { id: 3, color: 'success', label: "Don't check auth key" },
  { id: 4, color: 'warning', label: 'Success all' },
];
export const listWithRadioData = [
  { id: 2, color: 'primary', label: 'Read a book' },
  { id: 3, color: 'success', label: 'Learn to code' },
  { id: 4, color: 'info', label: 'Drink more water' },
];