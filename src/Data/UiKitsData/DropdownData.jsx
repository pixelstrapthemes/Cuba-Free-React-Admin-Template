
export const basicDropdownData = [
  {
    id: 2,
    title: 'Ecommerce',
    color: 'secondary',
    menuItems: [{label:'Product'}, {label:'Product details'}, {label:'Cart'}],
  },
  {
    id: 3,
    title: 'Ui kits',
    color: 'warning',
    menuItems: [{label:'Typography'}, {label:'Avatars'}, {label:'Grid'}],
  },
  {
    id: 4,
    title: 'Error page',
    color: 'danger',
    menuItems: [{label:'Error 400'}, {label:'Error 403'}, {label:'Error 500'}],
  },
];
export const roundedDropdownData = [
  {
    id: 2,
    title: 'Success',
    color: 'success',
    class: 'rounded-pill',
    menuItems: [{label:'Dark'},{label:'Light'}, {label:'Lighter'}],
  },
  {
    id: 3,
    title: 'Info',
    color: 'info',
    class: 'rounded-pill',
    menuItems: [{label:'Dark'},{label:'Light'}, {label:'Lighter'}],
  },
  {
    id: 4,
    title: 'Warning',
    color: 'warning',
    class: 'rounded-pill',
    menuItems: [{label:'Dark'},{label:'Light'}, {label:'Lighter'}],
  },
  {
    id: 5,
    title: 'Danger',
    color: 'danger',
    class: 'rounded-pill',
    menuItems: [{label:'Dark'},{label:'Light'}, {label:'Lighter'}],
  },
];
export const splitDropdownData = [
  {
    id: 2,
    title: 'Animations',
    color: 'outline-secondary',
    dropdownClass: 'separated-btn',
    buttonColor: 'secondary',
    menuItems: [{label:'Animate'}, {label:'AOS animations'}],
  },
  {
    id: 3,
    title: 'Charts',
    color: 'outline-success',
    dropdownClass: 'separated-btn',
    buttonColor: 'success',
    menuItems: [{label:'ECharts'}, {label:'Apex chart'}],
  },
  {
    id: 4,
    title: 'Email',
    color: 'outline-info',
    dropdownClass: 'separated-btn',
    buttonColor: 'info',
    menuItems: [{label:'Email app'}, {label:'Email compose'}],
  },
  {
    id: 5,
    title: 'Icons',
    color: 'outline-warning',
    dropdownClass: 'separated-btn',
    buttonColor: 'warning',
    menuItems: [{label:'Flag icons'}, {label:'FontAwesome icons'}, {label:'Ico icons'}, {label:'Feather icons'}],
  },
  {
    id: 6,
    title: 'Learning',
    color: 'outline-danger',
    dropdownClass: 'separated-btn',
    buttonColor: 'danger',
    menuItems: [{label:'Learning List'}, {label:'Detailed Course'}],
  },
];
export const justifyDropdownData = [
  {
    id: 2,
    title: 'Text-center',
    color: 'info',
    class: 'text-center',
    menuItems: [{label:'Chocolate'}, {label:'Ice-cream'}, {label:'Trophy'}],
  },
  {
    id: 3,
    title: 'Text-right',
    color: 'primary',
    class: 'text-end',
    menuItems: [{label:"I'm fine."}, {label:'ohh wow!!'}, {label:"That's the good news!"}],
  },
];
export const alignmentDropdownData = [
  {
    id: 2,
    groupClass: 'dropend',
    title: 'Success right',
    color: 'success',
    menuClass: 'text-end',
    menuItems: [{label:'Good luck'}, {label:'Good job'}, {label:'Done!'}],
    direction: 'right',
  },
  {
    id: 3,
    title: 'Primary bottom',
    color: 'primary',
    menuClass: 'text-end',
    menuItems: [{label:"It's important"}, {label:'Happy life'}, {label:'Another work'}],
    direction: 'down',
  },
  {
    id: 4,
    groupClass: 'dropstart',
    title: 'Danger left',
    color: 'danger',
    menuItems: [{label:'Threat'}, {label:'Dangerous'}, {label:'Alert'}],
    direction: 'left',
  },
];

export const dividerDropdownData = [
  {
    id: 2,
    title: 'Sports',
    color: 'primary',
    class: 'rounded-pill',
    menuItems: [
          { label: 'Badminton', dropdownDivider: false },
          { label: 'Tennis', dropdownDivider: false },
          { label: 'Kho-Kho', dropdownDivider: true },
          { label: 'Separated Link', dropdownDivider: false },
        ],
    direction: 'down',
  },
  {
    id: 3,
    title: 'Colors',
    color: 'secondary',
    class: 'rounded-pill',
    menuItems: [
      { label: 'Orange', dropdownDivider: false },
      { label: 'Yellow', dropdownDivider: false },
      { label: 'Red', dropdownDivider: true },
      { label: 'Separated Link', dropdownDivider: false },
      ],
    direction: 'down',
  },
];

export const helperCardDropdownData = [
  {
    id: 2,
    title: 'Warning Card',
    color: 'warning',
    head: 'Warning!',
    para: 'Please! Check your notifications.',
  },
  {
    id: 3,
    title: 'Alert Card',
    color: 'info',
    head: 'Danger!',
    para: "It's a danger path.",
  },
];