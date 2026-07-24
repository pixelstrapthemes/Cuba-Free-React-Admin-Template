export const gridOptionsTableHead = [
  { id: 1, para: 'Extra small', smallText: '<576px' },
  { id: 2, para: 'Small', smallText: '≥576px' },
  { id: 3, para: 'Medium', smallText: '≥768px' },
  { id: 4, para: 'Large', smallText: '≥992px' },
  { id: 5, para: 'Extra large', smallText: '≥1200px' },
  { id: 6, para: 'Extra extra large', smallText: '≥1400px', smallClass: 'digits' },
];
export const gridColumnData = [
  { id: 1, text: 'col-md-1', columnClass: '1' },
  { id: 2, text: 'col-md-2', columnClass: '2' },
  { id: 3, text: 'col-md-2', columnClass: '2' },
  { id: 4, text: 'col-md-3', columnClass: '3' },
  { id: 5, text: 'col-md-4', columnClass: '4' },
  { id: 6, text: 'col-md-5', columnClass: '5' },
  { id: 7, text: 'col-md-7', columnClass: '7' },
  { id: 8, text: 'col-md-6', columnClass: '6' },
  { id: 9, text: 'col-md-6', columnClass: '6' },
  { id: 10, text: 'col-md-8', columnClass: '8' },
  { id: 11, text: 'col-md-4', columnClass: '4' },
  { id: 12, text: 'col-md-9', columnClass: '9' },
  { id: 13, text: 'col-md-3', columnClass: '3' },
  { id: 14, text: 'col-md-10', columnClass: '10' },
  { id: 15, text: 'col-md-2', columnClass: '2' },
  { id: 16, text: 'col-md-12', columnClass: '12' },
];
export const verticalAlignmentData = [
  { id: 1, text1: 'one column', text2: 'two column', itemsClass: 'start' },
  { id: 2, text1: 'one column', text2: 'two column', itemsClass: 'center' },
  { id: 3, text1: 'one column', text2: 'two column', itemsClass: 'end' },
];
export const nestingData = [
  {
    id: 1,
    mainClass: 'col-9',
    child: [
      { colClass: 'col-5', text: 'Level 2: .col-5' },
      { colClass: 'col-7', text: 'Level 2: .col-7' },
    ],
  },
  {
    id: 2,
    mainClass: 'col-8',
    child: [
      { colClass: 'col-sm-2 col-4', text: 'Level 1: .col-2' },
      { colClass: 'col-sm-10 col-8', text: 'Level 1: .col-10' },
    ],
  },
];
export const orderData = [
  { id: 1, colClass: 'col-3', orderClass: '3', text: 'First Item (order-3)' },
  { id: 2, colClass: 'col-5', orderClass: 'first', text: 'Second Item (order-first)' },
  { id: 3, colClass: 'col-4', orderClass: 'last', text: 'Third Item (order-last)' },
  { id: 4, colClass: 'col-3', orderClass: '2', text: 'Fourth Item (order-2)' },
  { id: 5, colClass: 'col-sm-2 col-4', orderClass: '5', text: 'fifth Item (order-5)' },
  { id: 6, colClass: 'col-sm-6 col-4', orderClass: '4', text: 'sixth Item (order-2)' },
];
export const offsetData = [
  { id: 1, colClass: 'col-sm-5 col-4', offsetClass: '2', offsetClass2: 'offset-sm-3', text: 'col-5 offset-3' },
  { id: 2, colClass: 'col-sm-2 col-4', offsetClass: '1', offsetClass2: 'offset-sm-2', text: 'col-2 offset-2' },
  { id: 3, colClass: 'col-sm-4 col-5', offsetClass: '2', text: 'col-4 offset-2' },
  { id: 4, colClass: 'col-sm-3 col-4', offsetClass: '1', offsetClass2: 'offset-sm-2', text: 'col-3 offset-2' },
];