import { dynamicImage } from "../../CommonComponent/CommonImage";

export const romanFlatInputData = ["I", "II", "III", "IV", "V"];
export const multiplePaintingFlatData = [
  "Landscape",
  "Portrait",
  "Oil Painting",
  "Abstract art",
  "Acrylic",
];
export const romanOpenMenu = ["I", "II", "III"];
export const charOpenMenu = ["One", "Two", "Three"];
export const pixelstrapEdgestList = [
  "Tivo",
  "Cuba",
  "Roxo",
  "Oslo",
  "Voxo",
  "Sheltos",
  "Petkart",
  "Zeta",
];
export const pixelstrapRaisetList = ["Tivo", "Roxo", "Wingo", "Cuba", "Koho"];
export const colorsListBaseInput = [
  "Red",
  "Yellow",
  "Orange",
  "White",
  "Black",
  "Gray",
  "Brown",
  "Purple",
  "White",
];


//mega options data
export const variationRadioData = [
  {
    id: 1,
    colClass: "col-md-6",
    title: "Select your payment method",
    child: [
      {
        id: 1,
        labelText: "BOB",
        image: `${dynamicImage(`ecommerce/card.png`)}`,
        name: "radio1",
      },
      {
        id: 2,
        labelText: "MasterCard",
        image: `${dynamicImage(`ecommerce/mastercard.png`)}`,
        check: "checked",
        name: "radio1",
      },
      {
        id: 3,
        labelText: "Paypal",
        image: `${dynamicImage(`ecommerce/paypal.png`)}`,
        name: "radio1",
      },
      {
        id: 4,
        labelText: "VISA",
        image: `${dynamicImage(`ecommerce/visa.png`)}`,
        name: "radio1",
      },
    ],
  },
  {
    id: 2,
    colClass: "col-md-6",
    title: "What are the most important things to learn about web design?",
    child: [
      {
        id: 5,
        labelText: "A. HTML",
        name: "radio2",
      },
      {
        id: 6,
        labelText: "B. CSS",
        name: "radio2",
      },
      {
        id: 7,
        labelText: "C. Javascript",
        check: "checked",
        name: "radio2",
      },
      {
        id: 8,
        labelText: "D. Above the all",
        name: "radio2",
      },
    ],
  },
  {
    id: 3,
    title: "Radios With Creative Options & SVG Icons",
    child: [
      {
        id: 9,
        labelText: "The notification icon displayed new messages.",
        icon: "notification",
        iconColor: "danger",
        name: "radio3",
      },
      {
        id: 10,
        labelText: "The download icon indicated completion.",
        icon: "stroke-calendar",
        iconColor: "success",
        name: "radio3",
      },
      {
        id: 11,
        labelText: "The tag icon allowed easy categorization.",
        icon: "tag",
        iconColor: "stroke-dark",
        check: "checked",
        name: "radio3",
      },
      {
        id: 12,
        labelText: "The email icon was inaccessibly located.",
        icon: "stroke-email",
        iconColor: "primary",
        name: "radio3",
      },
    ],
  },
];

export const activitiesVariationCheckbox = [
  {
    id: 1,
    color: "success",
    labelText: "Reading",
  },
  {
    id: 2,
    color: "success",
    labelText: "Watching TV",
    check: "checked",
  },
  {
    id: 3,
    color: "danger",
    labelText: "Listening to music",
  },
  {
    id: 4,
    color: "danger",
    labelText: "Playing video games",
  },
  {
    id: 5,
    color: "success",
    labelText: "Painting/Drawing",
  },
];

export const upgradeVariationCheckbox = [
  {
    id: 1,
    text: "Voxo",
    sales: "270 Sales",
  },
  {
    id: 2,
    text: "Cuba",
    sales: "4.8K Sales",
  },
  {
    id: 3,
    text: "Multikart",
    sales: "2.6k Sales",
  },
  {
    id: 4,
    text: "Viho",
    sales: "2k Sales",
    check: "checked",
  },
];

export const defaultStyleFormData = [
  {
    id: 1,
    color: "primary",
    badgeTitle: "COD",
    digits: "50 INR",
    shipingText:
      "Estimated 2 Day Shipping ( Duties end tax may be due delivery )",
  },
  {
    id: 2,
    color: "secondary",
    badgeTitle: "Fast",
    digits: "100 INR",
    shipingText:
      "Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
  },
];
export const withoutBordersStyleFormData = [
  {
    id: 1,
    color: "warning",
    badgeTitle: "$39",
    digits: "100 MBPS",
    plansText: "Plans for 2/4/6 months are offered to new clients.",
    check: "checked",
  },
  {
    id: 2,
    color: "info",
    badgeTitle: "$50",
    digits: "Hired",
    plansText: "Plans for 2 years projects offered to new clients.",
  },
];
export const solidBorderStyleFormData = [
  {
    id: 1,
    image: `${dynamicImage(`blog/img.png`)}`,
    spanText:
      "We provide end to end digital solutions, right from designing your website/application development: Domain, Web Hosting, Email Hosting Registration.",
  },
  {
    id: 2,
    image: `${dynamicImage(`blog/blog.jpg`)}`,
    spanText:
      "When someone visits your homepage, your design should inspire them to stay. Therefore, your value proposition should be established on the homepage for visitors.",
  },
];
export const offerStyleBorderFormData = [
  {
    id: 1,
    color: "success",
    image: `${dynamicImage(`email-template/11.jpg`)}`,
    spanText:
      "Fruits are an essential part of a healthy diet, and offer many health benefits. They're packed with vitamins, minerals, and fiber, which can help improve digestion.",
  },
  {
    id: 2,
    color: "danger",
    image: `${dynamicImage(`email-template/10.jpg`)}`,
    spanText:
      "Flowers have long been used to express feelings and sentiments, and each bloom has its own distinct significance. For instance, while daisies signify innocence and purity.",
    check: "checked",
  },
];
export const inlineStyleFormData = [
  {
    id: 1,
    color: "warning",
    badgeTitle: "COD",
    digits: "50 INR",
    shipingText:
      "Estimated 14-20 Day Shipping ( Duties end taxes may be due upon delivery )",
  },
  {
    id: 2,
    color: "secondary",
    badgeTitle: "Fast",
    digits: "100 INR",
    shipingText:
      "Estimated 1 Day Shipping ( Duties end tax may be due upon delivery )",
  },
  {
    id: 3,
    color: "secondary",
    badgeTitle: "Standard",
    digits: "80 INR",
    shipingText:
      "Estimated 3 Day Shipping ( Duties end taxes may be due upon delivery )",
  },
  {
    id: 4,
    color: "warning",
    badgeTitle: "Local",
    digits: "Free",
    shipingText:
      "Estimated 15 Day Shipping ( Duties end taxes may be due upon delivery )",
  },
];

export const verticalStyleFormData = [
  {
    id: 1,
    megaTitle: "Delivery Option",
    child: [
      {
        id: 1,
        color: "primary",
        name: "radio5",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "COD",
        digits: "50 INR",
        spanText:
          "Estimated 10 to 15 Day Shipping ( Duties end taxes may be due delivery )",
      },
      {
        id: 2,
        color: "secondary",
        name: "radio5",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "Fast",
        digits: "100 INR",
        spanText:
          "Estimated 10 to 12 Day Shipping ( Duties end tax may be due delivery )",
      },
      {
        id: 3,
        color: "success",
        name: "radio5",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "Standard",
        digits: "80 INR",
        spanText:
          "Estimated 3 to 5 Day Shipping ( Duties end taxes may be due delivery )",
      },
      {
        id: 4,
        color: "info",
        name: "radio5",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "Local",
        digits: "Free",
        spanText:
          "Estimated 3 to 5 Day Shipping ( Duties end taxes may be due upon delivery )",
        check: "checked",
      },
    ],
  },
  {
    id: 2,
    megaTitle: "Buying Option",
    child: [
      {
        id: 5,
        color: "warning",
        cardClass: "mb-0",
        name: "radio7",
        badgeTitle: "Pixelstrap",
        digits: "250 INR",
        check: "checked",
        spanClass: "rating-star-wrapper",
        star: [
          { id: 1, icon: "star", class: "txt-warning" },
          { id: 2, icon: "star", class: "txt-warning" },
          { id: 3, icon: "star", class: "txt-warning" },
          { id: 4, icon: "star", class: "txt-warning" },
          { id: 5, icon: "star", class: "txt-warning m-r-5" },
        ],
        spanText: "5 start rating",
      },
      {
        id: 6,
        color: "danger",
        cardClass: "mb-0",
        name: "radio7",
        badgeTitle: "Multikart",
        digits: "150 INR",
        spanClass: "rating-star-wrapper",
        star: [
          { id: 1, icon: "star", class: "txt-warning" },
          { id: 2, icon: "star", class: "txt-warning" },
          { id: 3, icon: "star" },
          { id: 4, icon: "star" },
          { id: 5, icon: "star", class: "m-r-5" },
        ],
        spanText: "2 start rating",
      },
    ],
  },
];

export const horizontalStyleFormData = [
  {
    id: 1,
    megaTitle: "Delivery Option",
    child: [
      {
        id: 11,
        color: "primary",
        name: "radio22",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "COD",
        digits: "50 INR",
        spanText:
          "Estimated 5 Day Shipping ( Duties end taxes may be due delivery )",
      },
      {
        id: 12,
        colClass: "offset-sm-3",
        color: "secondary",
        name: "radio22",
        mediaBodyClass: "megaoption-space",
        badgeTitle: "Fast",
        digits: "100 INR",
        spanText:
          "Estimated 1 Day Shipping ( Duties end tax may be due delivery )",
        check: "checked",
      },
    ],
  },
  {
    id: 2,
    megaTitle: "Buying Option",
    child: [
      {
        id: 13,
        color: "success",
        name: "radio23",
        badgeTitle: "Pixelstrap",
        digits: "250 INR",
        spanClass: "rating-star-wrapper",
        star: [
          { id: 1, icon: "star", class: "txt-warning" },
          { id: 2, icon: "star", class: "txt-warning" },
          { id: 3, icon: "star", class: "txt-warning" },
          { id: 4, icon: "star", class: "txt-warning" },
          { id: 5, icon: "star", class: "txt-warning m-r-5" },
        ],
        spanText: "5 start rating",
      },
      {
        id: 14,
        colClass: "offset-sm-3",
        cardClass: "mb-0",
        color: "info",
        name: "radio23",
        badgeTitle: "Tivo",
        digits: "150 INR",
        check: "checked",
        spanClass: "rating-star-wrapper",
        star: [
          { id: 1, icon: "star", class: "txt-warning" },
          { id: 2, icon: "star" },
          { id: 3, icon: "star" },
          { id: 4, icon: "star" },
          { id: 5, icon: "star", class: "m-r-5" },
        ],
        spanText: "1 start rating",
      },
    ],
  },
];

export const pixelstrapThemeData = ["Tivo", "Cuba", "Roxo"];
export const favoriteColorsData = ["Yellow", "Red", "Orange"];
export const favoriteChocolatesData = [
  "Dark Chocolates",
  "Dairy Milk",
  "Kitkat",
];
export const favoriteThemeData = ["Oslo", "Koho", "Voxo"];
export const buttonDropdownData1 = ["Ecommerce", "Email", "Users", "Bookmarks"];
export const buttonDropdownData2 = ["Starter kit", "Gallery", "Blog", "Maps"];
export const buttonDropdownData3 = ["Widgets", "Project", "Contacts", "Tasks"];
export const buttonDropdownData4 = [
  "To-Do",
  "FAQ",
  "Knowledgebase",
  "Support Ticket",
];
export const segmentedButtonsData1 = [
  "Learning",
  "Editors",
  "Users",
  "Social App",
];
export const segmentedButtonsData2 = [
  "Search Result",
  "Tasks",
  "Projects",
  "Animation",
];

export const defaultCheckboxData = [
  {
    id: 1,
    title: "Default Checks",
    child: [
      {
        id: 10,
        labelText: "Default checkbox",
      },
      {
        id: 11,
        labelText: "Checked checkbox",
        check: "checked",
      },
    ],
  },
  {
    id: 2,
    title: "Disabled Checks",
    child: [
      {
        id: 12,
        labelText: "Disabled checkbox",
        disabled: "disabled",
      },
      {
        id: 13,
        labelText: "Disabled Checked checkbox",
        check: "checked",
        disabled: "disabled",
      },
    ],
  },
  {
    id: 3,
    title: "Right Checks",
    child: [
      {
        id: 14,
        groupClass: "form-check-reverse",
        labelText: "Reverse checkbox",
      },
      {
        id: 15,
        groupClass: "form-check-reverse",
        labelText: "Disabled reverse checkbox",
        check: "checked",
        disabled: "disabled",
      },
    ],
  },
];

//icon checkbox
export const iconCheckboxData = [
  {
    id: 1,
    icon: "sliders",
    text: "Sliders",
  },
  {
    id: 2,
    icon: "user",
    text: "User",
    check: "checked",
  },
  {
    id: 3,
    icon: "tags",
    text: "Tags",
  },
  {
    id: 4,
    icon: "android",
    text: "Android",
  },
  {
    id: 5,
    icon: "eye-slash",
    text: "Hidden",
  },
  {
    id: 6,
    icon: "folder-open",
    text: "Folder",
  },
  {
    id: 7,
    icon: "paper-plane",
    text: "Send",
  },
  {
    id: 8,
    icon: "cloud-upload",
    text: "Upload",
  },
];

export const imageWithCheckboxData = [
  {
    id: 1,
    title: "Custom",
    image: `${dynamicImage(`switch/1.jpg`)}`,
  },
  {
    id: 2,
    title: "Checked Image",
    image: `${dynamicImage(`switch/2.jpg`)}`,
    check: "checked",
  },
  {
    id: 3,
    title: "Disable Image",
    image: `${dynamicImage(`switch/3.jpg`)}`,
    disabled: "disabled",
  },
  {
    id: 4,
    title: "Disable Checked Image",
    image: `${dynamicImage(`switch/4.jpg`)}`,
    disabled: "disabled",
    check: "checked",
  },
];

export const imageWithRadioData = [
  {
    id: 1,
    title: "Custom",
    image: `${dynamicImage(`switch/5.jpg`)}`,
  },
  {
    id: 2,
    title: "Checked Image",
    image: `${dynamicImage(`switch/6.jpg`)}`,
    check: "checked",
  },
  {
    id: 3,
    title: "Disable Image",
    image: `${dynamicImage(`switch/7.jpg`)}`,
    disabled: "disabled",
  },
  {
    id: 4,
    title: "Disable Checked Image",
    image: `${dynamicImage(`switch/8.jpg`)}`,
    disabled: "disabled",
    check: "checked",
  },
];

export const borderedRadioData = [
  {
    id: 1,
    color: "secondary",
    check: "checked",
    text: "Koho Theme",
  },
  {
    id: 2,
    color: "success",
    text: "Roxo Theme",
  },
  {
    id: 3,
    color: "warning",
    text: "Voxo Theme",
  },
  {
    id: 4,
    color: "info",
    text: "Zeta Theme",
  },
];

export const iconRadioData = [
  {
    id: 1,
    icon: "sliders",
    text: "Sliders",
  },
  {
    id: 2,
    icon: "eye-slash",
    text: "Hidden",
    check: "checked",
  },
  {
    id: 3,
    icon: "folder-open",
    text: "Folder",
  },
  {
    id: 4,
    icon: "paper-plane",
    text: "Send",
  },
  {
    id: 5,
    icon: "user",
    text: "User",
  },
  {
    id: 6,
    icon: "trash-o",
    text: "Trash",
  },
  {
    id: 7,
    icon: "github",
    text: "github",
  },
  {
    id: 8,
    icon: "play-circle",
    text: "Play",
  },
];

export const filledRadioData = [
  {
    id: 11,
    color: "primary",
    check: "checked",
    text: "Product",
  },
  {
    id: 12,
    color: "warning",
    text: "Order history",
  },
  {
    id: 13,
    color: "danger",
    text: "Invoice",
  },
  {
    id: 14,
    color: "info",
    text: "Wishlist",
  },
];

export const defaultSwitchesData = [
  {
    id: 1,
    md: 6,
    title: "Custom Switches",
    child: [
      {
        id: 11,
        labelText: "Default switch checkbox input",
      },
      {
        id: 12,
        labelText: "Checked switch checkbox input",
        check: "checked",
      },
    ],
  },
  {
    id: 2,
    md: 6,
    title: "Disabled Switches",
    child: [
      {
        id: 21,
        labelText: "Disabled switch checkbox input",
        disabled: "disabled",
      },
      {
        id: 22,
        labelText: "Disabled checked switch checkbox input",
        check: "checked",
        disabled: "disabled",
      },
    ],
  },
  {
    id: 3,
    md: 12,
    title: "Right Switches",
    child: [
      {
        id: 31,
        groupClass: "form-check-reverse",
        labelText: "Reverse switch checkbox input",
      },
      {
        id: 32,
        groupClass: "form-check-reverse",
        labelText: "Disabled switch checkbox input",
        disabled: "disabled",
      },
    ],
  },
];

export const inlineInputTypesData = [
  {
    id: 1,
    title: "Inline Checkbox",
    child: [
      {
        id: 11,
        type: "checkbox",
        check: "checked",
        text: "I",
      },
      {
        id: 12,
        type: "checkbox",
        text: "II",
      },
      {
        id: 13,
        disabled: "disbaled",
        type: "checkbox",
        text: "III (disabled)",
      },
    ],
  },
  {
    id: 2,
    title: "Inline Radios",
    child: [
      {
        id: 14,
        type: "radio",
        check: "checked",
        name: "inlineRadioOptions",
        text: "1",
      },
      {
        id: 15,
        type: "radio",
        name: "inlineRadioOptions",
        text: "2",
      },
      {
        id: 16,
        type: "radio",
        name: "inlineRadioOptions",
        disabled: "disbaled",
        text: "3 (disabled)",
      },
    ],
  },
];

export const animatedButtonsData = [
  {
    id: 1,
    title: "Select your payment method",
    child: [
      {
        id: 11,
        type: "radio",
        name: "rdo-ani",
        text: "Visa",
      },
      {
        id: 12,
        type: "radio",
        name: "rdo-ani",
        text: "MasterCard",
      },
      {
        id: 13,
        type: "radio",
        name: "rdo-ani",
        check: "checked",
        text: "Paypal",
      },
      {
        id: 14,
        type: "radio",
        name: "rdo-ani",
        text: "G-pay",
      },
      {
        id: 15,
        type: "radio",
        name: "rdo-ani",
        text: "Bitpay",
      },
    ],
  },
  {
    id: 2,
    title: "What is your favorite social media?",
    child: [
      {
        id: 21,
        type: "checkbox",
        text: "Instagram",
      },
      {
        id: 22,
        type: "checkbox",
        text: "Facebook",
      },
      {
        id: 23,
        type: "checkbox",
        check: "checked",
        text: "Whatsapp",
      },
      {
        id: 24,
        type: "checkbox",
        text: "Twitter",
      },
    ],
  },
];

export const basicCheckboxData = [
  {
    id: 1,
    title: "Simple Checkbox",
    child: [
      {
        id: 11,
        text: "Blog",
      },
      {
        id: 12,
        text: "Gallery",
        check: "checked",
      },
      {
        id: 13,
        text: "Faq",
      },
      {
        id: 14,
        text: "Email",
      },
      {
        id: 15,
        text: "Icons",
      },
    ],
  },
];
export const basicRadioData = [
  {
    id: 2,
    title: "Simple Radios",
    child: [
      {
        id: 21,
        check: "checked",
        text: "Maps",
      },
      {
        id: 22,
        text: "Tasks",
      },
      {
        id: 23,
        text: "To-do",
      },
      {
        id: 24,
        text: "Forms",
      },
      {
        id: 25,
        text: "Login",
      },
    ],
  },
];
