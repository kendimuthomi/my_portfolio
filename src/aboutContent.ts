const license = {name:'Unsplash License', url:'https://unsplash.com/license'};

function photograph(key: string, id: string, credit: string, alt: string, caption: string, file = key) {
  return {key, credit, alt, caption, license, source:'https://unsplash.com/photos/' + id,
    src:'/about/' + file + '.webp', small:'/about/' + file + '-720.webp'};
}

export const aboutPhotos = [
  photograph('classroom','fKAUB1uYFcc','Nguyen Phan Nam Anh','Rows of desks in an empty classroom lit by tall windows','A classroom before the lesson'),
  photograph('code','6sAl6aQ4OWI','Fotis Fotopoulos','Computer monitors showing code above a desk with a keyboard and phone','A development workspace'),
  photograph('operations','ouSsREL1dEo','Cemrecan Yurtman','A motorcyclist carrying a delivery box rides down a city street at dusk','Motorcycle deliveries','motorcycle-delivery'),
  photograph('farm','5R_aP1yvwdo','David Kalinga','Rows of plants and irrigation lines in a field in Kitengela','Drip irrigation in Kitengela, Kenya'),
  photograph('crochet','9gCcWRQMyIo','Cary Bates','Colourful crocheted granny squares in blue, pink and orange tones','Colourful crochet squares','granny-squares'),
  photograph('nature','3ueFyg9AgC8','German Eduardo Jaber De Lima','A yellow caterpillar crawling on a green leaf','A closer look at change'),
  {key:'caterpillar', credit:'Jackline Muthomi', alt:'A bright yellow caterpillar curled among dry leaves and green stems.', caption:'Caterpillar study', license:{name:'',url:''}, source:'', src:'/caterpillar.jpg', small:''},
  photograph('wireframe','gcHFXsdcmJE','Kelly Sikkema','A yellow pen resting on hand-drawn interface wireframes','Planning an interface'),
];

export type AboutPhoto = typeof aboutPhotos[number];

export const chapters = [
  {title:'The classroom', photo:0, lead:'I began as an English and Literature teacher and later took on school leadership responsibilities.', detail:'I earned a Bachelor of Education (Arts), specialising in English and Literature, and completed a Master of Education through Liverpool John Moores University via Unicaf. Teaching and research taught me to explain complex ideas clearly, while school leadership gave me practice solving problems with other people.'},
  {title:'Discovering technology', photo:1, lead:'Software engineering training through ALX/Holberton gave me a new set of tools for solving problems.', detail:'I learned to build interfaces, connect them to APIs and work with backend systems. In the classroom I learned to pay attention when an explanation didn’t land. I bring that same habit to designing an interface.'},
  {title:'Building real solutions', photo:7, lead:'I built a school management system with role-based functionality and M-Pesa payments, and collaborated on healthcare technology applications.', detail:'I’m drawn to software that supports everyday work. For a school system, that means thinking about who needs access to which tasks and how payments fit into the school’s existing processes.'},
  {title:'Technology and leadership', photo:2, lead:'As Head of Operations at DAU Technologies, I work across technology and logistics. Most of our deliveries are made by motorcycle.', detail:'Coordinating people and business operations has helped me see where software can remove friction, and where a clearer process or better communication comes first.'},
];

export const perspectives = [
  ['Education','Teaching taught me to make complex ideas easier to understand and to notice when someone needs a different explanation.'],
  ['Software engineering','I enjoy turning a practical problem into something people can use, from the interface through to the data.'],
  ['Design & UX','I pay attention to where people hesitate and what they need to know before taking the next step.'],
  ['Technology operations','Operations keeps me close to the handoffs between people, tools and service delivery.'],
  ['Farming','Farming gives me a reason to slow down, observe changes and adjust to what I see.'],
  ['Crocheting','Crochet is a way to work with colour and texture and see what small, repeated choices add up to.'],
];

export const defaultJournal = [6, 5, 3, 4, 2, 1, 0].map(index => ({
  source: 'bundled' as const, key: aboutPhotos[index].key, caption: aboutPhotos[index].caption,
}));
