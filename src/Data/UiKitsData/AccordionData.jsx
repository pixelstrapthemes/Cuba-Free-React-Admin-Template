import { CheckSquareIcon, MessageCircleIcon } from "../../CommonComponent/SvgIcons";

export const flushAccordionData = [
  {
    id: 2,
    header: 'What is bootstrap?',
    list: [
      { content: 'First and foremost, Bootstrap is easy to learn. Due to its popularity, plenty of tutorials and online forums are available to help you get started.' },
      { content: 'One of the reasons why Bootstrap is so popular among web developers and web designers is that it has a simple file structure. Its files are compiled for easy access, and it only requires basic knowledge of HTML, CSS, and JS to modify them.' },
      { content: 'You can also use themes for popular content management systems as learning tools. For example, most WordPress themes were developed using Bootstrap, which any beginner web developer can access. ' },
      { content: "To increase the site's page load time, Bootstrap minifies the CSS and JavaScript files. Additionally, Bootstrap maintains consistency across the syntax between websites and developers, which is ideal for team-based projects." },
    ],
  },
  {
    id: 3,
    header: 'Bootstrap Image System',
    list: [
      { content: 'Bootstrap handles the image display and responsiveness with its predefined HTML and CSS rules.' },
      { content: "Adding the .img-responsive class will automatically resize images based on the users' screen size. This will benefit your website’s performance, as reducing image sizes is part of the site optimization process." },
      { content: "Bootstrap also provides additional classes like .img-circle and .img-rounded, which help to modify the images' shape." },
    ],
  },
];
export const withIconsAccordionData = [
  {
    id: 1,
    icon: <MessageCircleIcon />,
    title: 'Chats with others',
    body: [{ list: 'You get the same features in Chat and Chat in Gmail, but the integrated Gmail experience provides a central location to communicate with friends, family, or coworkers between emails.' }, { strongText: 'Chat:', list: " Use when you prefer a dedicated chat experience and don't mind switching between different apps." }],
  },
  {
    id: 2,
    icon: <CheckSquareIcon />,
    title: 'Right way to code',
    body: [
      { list: '1) Decide on the indentation and keep it that way.' },
      { list: '2) Make comments.' },
      { list: '3) Consistent name scheme.' },
      { list: "4) Don't repeat code." },
      { list: '5) Avoid writing long code lines.' },
      { list: '6) Break down a big task into smaller chunks.' },
      { list: '7) Organize your program into smaller files.' },
      { list: '8) Write clever code that is also readable.' },
    ],
  },
];

export const multipleCollapseData = [
  { id: 'collapse1', color: 'primary', text: 'Toggle first element' },
  { id: 'collapse2', color: 'warning', text: 'Toggle second element' }
];