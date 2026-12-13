// Central product data. Images live in src/assets/products/ and are referenced by file name.
const files = import.meta.glob('../assets/products/*.{jpg,jpeg,png,webp,svg}', { eager: true, query: '?url', import: 'default' })
const img = (name) => files[`../assets/products/${name}`] || files['../assets/products/placeholder.svg']

// The image file defaults to "<slug>.jpg"; pass a 8th argument to use another file.
const item = (id, slug, name, category, price, desc, popular = false, file = `${slug}.jpg`) =>
  ({ id, slug, name, category, price, desc, popular, image: img(file), focus: '50% 50%', theme: { to: '#1c1917' } })

export const CATEGORIES = ['All Items', 'Burgers', 'Pizza', 'Fries', 'Chicken', 'Paratha Rolls', 'Sandwiches']

export const PRODUCTS = [
  { id: 1, slug: 'pepperoni-pizza', name: 'Pepperoni Pizza', category: 'Pizza', price: 1350, rating: 4.9, bestseller: true, tag: 'Stretchy classic',
    desc: 'Crispy-edged pepperoni, a blanket of melted mozzarella and a golden hand-stretched crust. Pull a slice and watch the cheese go.',
    image: img('pepperoni-pizza.jpg'), aspect: 1, focus: '50% 50%', theme: { from: '#ff7a2b', to: '#8f1408', accent: '#ffd36b', word: 'PIZZA' } },
  { id: 2, slug: 'double-cheeseburger', name: 'Double Cheeseburger', category: 'Burgers', price: 950, rating: 4.9, bestseller: true, tag: 'Crowd favourite',
    desc: 'Two smashed beef patties, melted American cheese, pickles and house sauce in a toasted sesame bun.',
    image: img('double-cheeseburger.jpg'), aspect: 1.5, focus: '50% 50%', theme: { from: '#7a1d2c', to: '#1a0d10', accent: '#f5b82e', word: 'BURGER' } },
  { id: 3, slug: 'french-fries', name: 'Golden French Fries', category: 'Fries', price: 350, rating: 4.7, bestseller: false, tag: 'Shareable',
    desc: 'Thick-cut, seasoned and crisped until golden. Served in a basket with a pot of ketchup.',
    image: img('french-fries.jpg'), aspect: .8, focus: '50% 62%', theme: { from: '#ffd23f', to: '#f08a1c', accent: '#8a1a10', word: 'FRIES', dark: true } },
  { id: 4, slug: 'crispy-chicken-tenders', name: 'Crispy Chicken Tenders', category: 'Chicken', price: 750, rating: 4.8, bestseller: true, tag: 'Extra crunch',
    desc: 'Juicy chicken in a crunchy golden crumb, finished with herbs and served with creamy dipping sauce.',
    image: img('chicken-tenders.jpg'), aspect: 1, focus: '50% 50%', theme: { from: '#c8401c', to: '#5e0d0d', accent: '#ffb347', word: 'CHICKEN' } },
  { id: 5, slug: 'cheeseburger-meal', name: 'Cheeseburger Meal', category: 'Burgers', price: 1250, rating: 4.8, bestseller: true, tag: 'Combo meal',
    desc: 'Stacked cheeseburgers with a side of hot fries and crispy chicken nuggets. The full CRAVE feast.',
    image: img('burger-meal.jpg'), aspect: .78, focus: '50% 55%', theme: { from: '#5a2410', to: '#0b0908', accent: '#f5b82e', word: 'COMBO' } },
  // Burgers
  item(6, 'classic-beef-burger', 'Classic Beef Burger', 'Burgers', 650, 'A juicy beef patty with crisp lettuce, tomato, onion and house sauce.'),
  item(7, 'cheeseburger', 'Cheeseburger', 'Burgers', 750, 'Grilled beef under melting cheddar with fresh, crunchy toppings.'),
  item(8, 'chicken-burger', 'Chicken Burger', 'Burgers', 550, 'A golden crispy chicken fillet with cheese, lettuce and creamy mayo.'),
  item(9, 'veggie-burger', 'Veggie Burger', 'Burgers', 450, 'A crisp vegetable patty with tomato, lettuce and a cool creamy sauce.'),
  item(10, 'fish-burger', 'Fish Burger', 'Burgers', 700, 'Crumbed fish fillet, fresh lettuce and tangy tartare in a soft bun.'),
  item(11, 'turkey-burger', 'Turkey Burger', 'Burgers', 900, 'A lean, seasoned turkey patty with cheese, onion and fresh greens.'),
  item(12, 'bacon-burger', 'Bacon Burger', 'Burgers', 1100, 'Beef patty, crispy beef bacon and a generous pour of cheese sauce.'),
  item(13, 'bbq-burger', 'BBQ Burger', 'Burgers', 800, 'Flame-grilled beef brushed with smoky barbecue sauce.'),
  item(14, 'mutton-lamb-burger', 'Mutton/Lamb Burger', 'Burgers', 1150, 'Rich, spiced mutton patties with pickles, tomato and melted cheese.'),
  item(15, 'double-triple-decker-burger', 'Double/Triple Decker Burger', 'Burgers', 1250, 'Stacked patties and cheese for the seriously hungry.'),
  item(16, 'sliders-burger', 'Sliders Burger', 'Burgers', 950, 'A sharing plate of mini burgers, each packed with full-size flavour.'),
  // Pizza
  item(17, 'four-cheese-pizza', 'Four Cheese Pizza', 'Pizza', 1450, 'Four melted cheeses on a golden crust with a long, stretchy pull.'),
  item(18, 'veggie-supreme-pizza', 'Veggie Supreme Pizza', 'Pizza', 1250, 'Peppers, olives, onion and mushrooms over rich tomato sauce.'),
  item(19, 'buffalo-chicken-pizza', 'Buffalo Chicken Pizza', 'Pizza', 1550, 'Spicy buffalo chicken, red onion and a cooling ranch drizzle.'),
  item(20, 'sausage-pizza', 'Sausage Pizza', 'Pizza', 1400, 'Seasoned beef sausage crumbles with mozzarella and tomato.'),
  item(21, 'mushroom-pizza', 'Mushroom Pizza', 'Pizza', 1300, 'Sliced mushrooms, mozzarella and herbs on a crisp base.'),
  item(22, 'chicken-alfredo-pizza', 'Chicken Alfredo Pizza', 'Pizza', 1600, 'Tender chicken and mozzarella on a creamy Alfredo base.', true),
  // Fries
  item(23, 'crinkle-cut-fries', 'Crinkle Cut Fries', 'Fries', 350, 'Ridged, golden fries with extra crunch in every groove.'),
  item(24, 'smiley-fries', 'Smiley Fries', 'Fries', 400, 'Crisp potato smiles with a soft, fluffy centre.'),
  item(25, 'tater-tots', 'Tater Tots', 'Fries', 450, 'Bite-sized seasoned potato, crisp outside and soft inside.'),
  item(26, 'steak-fries', 'Steak Fries', 'Fries', 420, 'Thick-cut and hearty, with a fluffy potato middle.'),
  item(27, 'truffle-fries', 'Truffle Fries', 'Fries', 650, 'Fries tossed in truffle oil and finished with cheese and herbs.'),
  item(28, 'waffle-fries', 'Waffle Fries', 'Fries', 500, 'Lattice-cut fries made for scooping up sauce.'),
  item(29, 'potato-wedges', 'Potato Wedges', 'Fries', 380, 'Seasoned skin-on style wedges, golden and filling.'),
  item(30, 'shoestring-fries', 'Shoestring Fries', 'Fries', 320, 'Thin, light and extra crispy.'),
  item(31, 'cottage-fries', 'Cottage Fries', 'Fries', 400, 'Home-style fries with a warm spiced finish.'),
  // Chicken
  item(32, 'classic-fried-chicken', 'Classic Fried Chicken', 'Chicken', 750, 'Buttermilk-marinated chicken in a craggy, golden coating.', true),
  item(33, 'korean-fried-chicken', 'Korean Fried Chicken', 'Chicken', 950, 'Double-crisp chicken in a sweet and spicy gochujang glaze.'),
  item(34, 'garlic-parmesan-fried-chicken', 'Garlic Parmesan Fried Chicken', 'Chicken', 990, 'Crunchy chicken tossed in garlic butter and parmesan.'),
  item(35, 'honey-butter-fried-chicken', 'Honey Butter Fried Chicken', 'Chicken', 950, 'Crispy chicken glazed with warm honey butter.'),
  item(36, 'spicy-buffalo-fried-chicken', 'Spicy Buffalo Fried Chicken', 'Chicken', 900, 'Fiery buffalo sauce over crisp, juicy chicken.'),
  item(37, 'lemon-pepper-fried-chicken', 'Lemon Pepper Fried Chicken', 'Chicken', 900, 'Zesty lemon and cracked black pepper on a crisp crust.'),
  // Paratha Rolls
  item(38, 'paneer-tikka-wrap', 'Paneer Tikka Wrap', 'Paratha Rolls', 450, 'Charred paneer tikka, peppers and mint chutney in a flaky wrap.'),
  item(39, 'chicken-makhani-wrap', 'Chicken Makhani Wrap', 'Paratha Rolls', 550, 'Tandoori chicken in buttery makhani sauce with rice and cheese.', true),
  item(40, 'chana-masala-wrap', 'Chana Masala Wrap', 'Paratha Rolls', 320, 'Spiced chickpeas, onion, tomato and tangy imli chutney.'),
  item(41, 'soya-chaap-wrap', 'Soya Chaap Wrap', 'Paratha Rolls', 420, 'Tandoori soya chaap with crunchy slaw and green chutney.'),
  item(42, 'spicy-potato-mutton-wrap', 'Spicy Potato Mutton Wrap', 'Paratha Rolls', 750, 'Mutton keema and crisp potato with green chilli and lemon.'),
  item(43, 'masala-egg-wrap', 'Masala Egg Wrap', 'Paratha Rolls', 300, 'Masala omelette with peppers, onion and green chutney.'),
  // Sandwiches
  item(44, 'veg-club-sandwich', 'Veg Club Sandwich', 'Sandwiches', 450, 'Grilled bread layered with cucumber, tomato, lettuce and mayo.'),
  item(45, 'paneer-tikka-sandwich', 'Paneer Tikka Sandwich', 'Sandwiches', 550, 'Tandoori paneer with capsicum and onion, grilled until crisp.'),
  item(46, 'chicken-mayo-sandwich', 'Chicken Mayo Sandwich', 'Sandwiches', 480, 'Shredded chicken in creamy peppered mayo with lettuce.', true),
  item(47, 'cheese-grilled-sandwich', 'Cheese Grilled Sandwich', 'Sandwiches', 500, 'Buttery toasted bread with melted cheese, tomato and oregano.'),
  item(48, 'spicy-veg-sandwich', 'Spicy Veg Sandwich', 'Sandwiches', 420, 'Fresh vegetables with a zesty green chutney kick.'),
  item(49, 'tuna-sandwich', 'Tuna Sandwich', 'Sandwiches', 650, 'Light tuna mayo with lettuce and black pepper.'),
]

const byId = (id) => PRODUCTS.find((p) => p.id === id)
export const OFFERS = [
  { id: 'o1', title: 'The Big Crave Combo', sub: 'Cheeseburger meal + any dip + drink', price: 1650, was: 2100, color: 'from-tomato to-burgundy', image: byId(5).image, focus: '50% 50%', theme: byId(5).theme },
  { id: 'o2', title: 'Pizza Night', sub: 'Pepperoni pizza + golden fries', price: 1550, was: 1700, color: 'from-ember to-tomato', image: byId(1).image, focus: '50% 50%', theme: byId(1).theme },
  { id: 'o3', title: 'Bucket of Crunch', sub: 'Chicken tenders + large fries + sauce', price: 999, was: 1200, color: 'from-gold to-ember', image: byId(4).image, focus: '50% 50%', dark: true, theme: byId(4).theme },
]

export const REVIEWS = [
  { id: 1, name: 'Maria S.', role: 'Pizza regular', rating: 5, text: 'That pepperoni pizza is unreal. Proper cheese pull, crispy edges, and it arrived piping hot.' },
  { id: 2, name: 'Daniel K.', role: 'Burger hunter', rating: 5, text: 'The Double Cheeseburger is the real deal. Juicy patties, melty cheese, better than the sit-down places.' },
  { id: 3, name: 'Aisha R.', role: 'Fries fanatic', rating: 4, text: 'Thick, golden, properly seasoned fries. We ordered two baskets and still fought over the last one.' },
  { id: 4, name: 'Tom W.', role: 'Late-night customer', rating: 5, text: 'Chicken tenders are stupidly crunchy and the dip is perfect. Delivery in 25 minutes.' },
]
