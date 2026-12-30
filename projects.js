const projects = [
 {
  id:'ralla', name:'Ralla', category:'Mobile wallet', type:'case', cover:['home','activity'],
  intro:'A mobile wallet for Sri Lanka that helps people decide what to do when a payment is still pending.',
  question:'Would you pay the same bill twice?',
  context:'Imagine your balance drops by LKR 2,350, but your electricity bill still says “Checking”. There’s no receipt. It’s tempting to tap Pay again.',
  choices:[
   ['Reading the reviews','I looked at 52 finance apps and 83 public app store reviews. One reviewer described retrying a transfer after a reversal message. Later, all three attempts appeared to have gone through. I chose that moment of uncertainty as my design problem.'],
   ['Making a pending payment visible','I put the amount on hold, the bill reference, who is checking the payment and the next update time on one screen. A second attempt opens the original transaction, with its details ready to send to support.']
  ],
  test:'I’d test “Checking” against “Funds on hold” and ask people what they think happened to their money. Would they wait, contact support or try again?',
  gallery:[['home','Wallet overview'],['bills','Saved bills'],['duplicate','Repeat payment check'],['pending','Payment status'],['case','Payment help'],['caseReview','Review a request']],
  demo:{title:'Explore the wallet',start:'home',task:'Select Pay bills, then Electricity. Follow the original payment to see when the next update is due.'},
  alt:[{title:'Language options',intro:'The same pending electricity payment in Sinhala and Tamil.',items:[['si','Sinhala'],['ta','Tamil']]}],
  link:'https://www.figma.com/design/exCM9xCaX1suVQGdzoMqhN/Ralla-Mobile?node-id=1577702975-2&t=mYaSB5w1EXpwgzdu-1',
  note:'An original wallet concept with 164 Figma frames. The review sample informed the design. The prototype has yet to be tested with users.'
 },
 {
  id:'pickme',name:'PickMe Rides',category:'Ride booking',type:'case',cover:['option0','driver0'],
  intro:'A ride-booking concept that separates the wait for a driver from the time spent on the road.',
  question:'Is the Tuk three minutes away, or eighteen?',
  context:'On a trip from Independence Square to One Galle Face, both numbers are useful. A rider needs to know when to be outside and how long the journey will take.',
  choices:[
   ['Two times, two decisions','I placed the pickup estimate next to each vehicle. The trip duration stays with the route above the options, so changing the vehicle keeps the journey in context.'],
   ['One last look before booking','I added a fare breakdown and a review step. Riders can confirm the meeting point, change between cash and card, and check the estimate before they book.']
  ],
  test:'I’d compare direct booking with the extra review step. Does a chance to correct the pickup or payment method justify one more tap?',
  gallery:[['home','Where to?'],['option0','Compare vehicles'],['fare0','Estimated fare'],['review0','Check the ride'],['payment0','Payment method'],['driver0','Driver arrival']],
  demo:{title:'Book a ride in Colombo',start:'home',task:'Select One Galle Face from Recent places. Compare the rides and check the pickup point before booking.'},
  alt:[{title:'A second route in Galle',intro:'At Galle Railway Station, the main entrance and taxi stand are different meeting points. This variation lets riders choose a pickup spot before comparing vehicles.',id:'galle',items:[['plan0','Station pickup'],['choose000','Tuk to Galle Fort'],['review011','Meeting point and card']],demo:{title:'Try the Galle route',start:'start',task:'Select Shoba Travellers Tree. Compare the main entrance with the taxi stand and choose a ride.'}}],
  note:'Unofficial, independent UI/UX study based on public references. PickMe did not commission or endorse this project. Times and fares are illustrative.'
 },
 {
  id:'mobitel',name:'Mobitel Selfcare',category:'Telecom',type:'case',cover:['home','compare1'],
  intro:'A prepaid mobile experience that helps people compare data plans and check what they’ll have left after activation.',
  question:'Will this package last, and can I afford it?',
  context:'Gigabytes alone tell only part of the story. A prepaid customer also needs to compare validity, calls, texts and the balance left after purchase.',
  choices:[
   ['Compare the same details','I aligned three offers in columns so customers can compare each allowance across a single row. The selected column and the action below it update together.'],
   ['Handle a short balance','With Rs. 640 available, a Rs. 749 plan leaves a Rs. 109 shortfall. I show the difference and give customers a choice between reloading and choosing another package.']
  ],
  test:'I’d ask customers to find a package that covers two weeks, then explain its expiry date and the amount left on their account before activating.',
  gallery:[['home','Current allowance'],['packages','Package list'],['compare1','Side-by-side comparison'],['review1','Review activation'],['shortfall','Balance shortfall'],['active1','Active packages']],
  demo:{title:'Compare prepaid packages',start:'home',task:'Open Browse packages and compare all three plans. Select the 12 GB option to explore the short-balance flow.'},
  alt:[{title:'Language and contrast',intro:'Home screen explorations in Sinhala, Tamil and dark mode.',items:[['Sinhala','Sinhala'],['Tamil','Tamil'],['dark','Dark mode']]}],
  note:'Independent design study. This is an unofficial concept with sample packages and prices. SLT-MOBITEL did not commission or endorse it.'
 },
 {
  id:'grocery',name:'Grocery App',category:'Grocery shopping',type:'ui',cover:['0','1'],
  intro:'A shopping flow for fresh produce, from browsing a local offer to checking the final basket.',
  question:'What exactly am I buying?',
  context:'A price for tomatoes only makes sense alongside a weight. The unit, amount and price stay visible from the product grid to the basket.',
  choices:[
   ['Recognise and compare','I used large product photos, clear pack sizes and a consistent plum action colour for adding items and checking out.'],
   ['See the total before checkout','The cart puts quantity controls next to each item. Delivery, VAT and discounts appear separately, and the checkout button repeats the total.']
  ],
  gallery:[['0','Browse groceries'],['1','Tomato details'],['2','Basket and total']],
  alt:[{title:'Inside the UI kit',intro:'The palette, iconography, product photography and reusable controls behind the shopping screens.',boards:true,items:[['6','Colour palette'],['3','Icons and typography'],['4','Product cutouts'],['5','UI components']]}],
  test:'I’d ask shoppers to change the number of packs, then tell me the total weight and how much they expect to pay including delivery.'
 },
 {
  id:'ticket',name:'Spoton Cinemas',category:'Ticket booking',type:'ui',cover:['0','9'],
  intro:'A cinema booking experience that connects film discovery, seat selection and a mobile ticket.',
  question:'How does a movie become a seat in a cinema?',
  context:'Booking a film involves decisions about the venue, screening and seats. Each screen gives one of those decisions room, with poster artwork keeping the selected film recognisable.',
  choices:[
   ['Choose a showing','The film page pairs a horizontal date selector with available times. A selected show makes the reservation action available.'],
   ['Check the seats','The seat plan shows the screen position, a colour key and a ticket summary before payment. The mobile pass brings the film artwork and barcode together.']
  ],
  gallery:[['0','Movie discovery'],['1','Cinema locations'],['6','Date and showtime'],['7','Seat availability'],['9','Selection and total'],['10','Mobile ticket']],
  test:'I’d check whether people can tell a reserved seat from an available one at low screen brightness. A shape or icon could give that distinction a second cue.',
  note:'A cinema UI exploration. Film artwork and trademarks belong to their respective owners.'
 },
 {
  id:'gym',name:'Peak-X Fitness',category:'Fitness & wellness',type:'ui',cover:['0','7'],
  intro:'A gym app for finding a trainer, choosing a session and keeping track of upcoming classes.',
  question:'Start with a trainer or a time?',
  context:'Some members follow a particular trainer. Others have one free hour and want a class that fits it. The home screen offers a starting point for both.',
  choices:[
   ['Choose by speciality','Trainer cards bring speciality, rating and availability together, so members can open the schedule for someone who matches their goal.'],
   ['Choose by day','The class view puts dates above the available sessions. A booking confirmation gathers the class, date, time and trainer in one place.']
  ],
  gallery:[['0','Member sign-in'],['10','Session dashboard'],['5','Find a trainer'],['6','Available times'],['7','Book a session'],['8','Booking confirmation']],
  test:'I’d give members a narrow time window and ask them to find a yoga class. Would they start with the trainer list or the schedule?'
 },
 {
  id:'spare',name:'Spare Parts',category:'Auto parts marketplace',type:'ui',team:true,cover:['8','139'],
  intro:'A collaborative shopping experience for finding vehicle parts, checking options and managing purchases.',
  question:'Which part should go in the cart?',
  context:'Vehicle parts can look similar yet vary widely in price and specification. Our group project brings product photos, categories, reviews and shopping tools into one mobile flow.',
  choices:[
   ['Browse or search','The team explored two entry points. Category icons support visual browsing, while the search view pairs results with longer product names, prices and filters.'],
   ['Keep track of a shortlist','A wishlist keeps possible parts together. The cart allows individual items to be selected, and purchase history gives customers a way back to previous orders.']
  ],
  gallery:[['3','Store home'],['2','Search results'],['8','Wheel hub details'],['139','Saved items'],['143','Cart selection'],['160','Recent purchases']],
  test:'I’d test whether shoppers can confirm that a part fits their vehicle. If they still need to ask the seller, make compatibility more prominent.',
  note:'Group project. The screens shown here represent the team’s collective design work.'
 }
];
