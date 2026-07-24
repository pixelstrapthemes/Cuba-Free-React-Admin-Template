import { ArrowDownRight, ArrowUpRight } from "react-feather";

export const scrollingContentData = [
  {
    id: 1,
    heading: 'Wed designer',
    child: [
      {
        id: 1,
        para: 'For a site to be successful, a designer must be able to communicate their ideas, chat with a firm about what they want, and inquire about the target audience.',
        margin: 'mt-3',
      },
      {
        id: 2,
        para: "As a web designer, you either prefer to work freelance for several different businesses at once or you may choose to work for just one. In either case, you'll need good time management skills to keep several projects moving forward.",
        margin: 'mt-2',
      },
      {
        id: 3,
        para: "Although a designer doesn't write the code that makes a site work, it doesn't hurt to have a basic understanding of HTML or CSS to make minor adjustments to a site. You'll find it simpler to edit templates, improve typefaces, or change item placements if you have a basic understanding of how things work.",
        margin: 'mt-2',
      },
      {
        id: 4,
        para: 'Most businesses employ a certain font or typography so that clients can quickly distinguish them from their rivals. Since designers now have access to a wider variety of fonts, firms may more easily and precisely communicate their brands through typography.',
        margin: 'my-2',
        padding: 'pb-4',
      },
    ],
  },
  {
    id: 2,
    heading: 'UX designer',
    child: [
      {
        id: 1,
        para: 'User research, persona creation, building wire frames and interactive prototypes, and testing ideas are among the common tasks of a UX designer. These duties can differ greatly between organizations..',
        margin: 'mt-3',
      },
      {
        id: 2,
        para: 'Create solutions that will be helpful for the issues and situations that exist right now, not for those that will. With the right materials, assist people in organizing their time, completing things more quickly, and optimizing it.',
        margin: 'mt-3',
      },
      {
        id: 3,
        para: 'Based on the data received from users, improve them. Adapt existing solutions to the requirements, hopes, difficulties, and expectations of users.',
        margin: 'mt-3',
      },
      {
        id: 4,
        para: "Keep in mind that you are creating solutions to particular challenges for a particular population living in a particular habitat. Always remember to correctly contextualise your thoughts and determine whether they are actually appropriate for the situation. It's sometimes necessary to concede that a digital solution is not the most appropriate choice in a certain circumstance.",
        margin: 'mt-3',
      },
    ],
  },
];
export const fullScreenModalData = [
  {
    id: 1,
    title: 'Web design ',
    para: 'We build specialized websites for companies, list them on digital directories, and set up a sales funnel to boost ROI.',
  },
  {
    id: 2,
    title: 'Content marketing ',
    para: "Through better opportunities and knowledgeable marketing strategies, we aid business funnel. We won't only hit the target; instead, we'll aim higher and surpass the objectives.",
  },
  {
    id: 3,
    title: 'PPC ',
    para: 'Customized advertising to increase visitors and improve conversion. To increase retention, identify the correct audience and remarket to them.',
  },
  {
    id: 4,
    title: 'UX designer ',
    para: " The capacity to comprehend and experience other people's feelings is known as empathy. A positive consumer experience is prioritized by UX. The finest UX designers spend time studying individuals and their tendencies because of this. Designers may produce goods that genuinely engage and excite customers by having a thorough understanding of the end consumers.",
  },
];
export const largeModalData = [
  {
    id: 1,
    para: "No matter how talented you are as a content writer or creator, you will always fail if you don't have a clear set of goals.",
  },
  {
    id: 2,
    para: 'First of all, without goals, there is no way to determine your success. Additionally, you lack direction.',
  },
  {
    id: 3,
    para: 'Together with your team, respond to the following questions to make sure they are:',
    child: [
      { id: 1, para1: 'What must you achieve, and by when?' },
      { id: 2, para1: 'How will you evaluate your level of success?' },
      { id: 3, para1: 'Can you accomplish it with the available resources?' },
      { id: 4, para1: 'Does it advance your core business aims? ' },
    ],
  },
];

export const balanceModalCardData = [
  { id: 1, color: 'danger', icon: <ArrowDownRight/>, text: 'Investment', rate: '78.8K', percent: '-11.67%' },
  { id: 2, color: 'success', icon: <ArrowUpRight/>, text: 'Cash Back', rate: '19.7K', percent: '+10.67%' },
];