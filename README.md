# CRAVE — Premium Cinematic Fast Food (Stage 1 frontend)

    npm install
    npm run dev          # http://localhost:5173
    npm run build        # production build

## Structure
    src/
      App.jsx                  page composition
      components/
        Hero.jsx               cinematic carousel (type, floaters, bg crossfade, progress, prev/next)
        FoodArt.jsx            renders the product photograph (object-cover crop)
        Sections.jsx           Marquee, Signature, BestSellers, Menu (filter+search), Offers, Story, Reviews, Footer
        ProductCard.jsx · CartDrawer.jsx · Navbar.jsx · Reveal.jsx
      context/CartContext.jsx  cart state (add / qty / remove / total)
      services/api.js          ONLY place components get data — replace bodies with fetch() later
      data/products.js         demo data shaped like a future API/DB payload
      hooks/useIsMobile.js

## Photography
Real photos live in `src/assets/` (pepperoni-pizza, double-cheeseburger, french-fries, crispy chicken tenders, burger-meal)
and are wired up in `src/data/products.js`. To add a product, drop a photo in `src/assets/`, import it and add an entry.
No illustrations are used anywhere.

## Adding images and products
- Replace an image: overwrite `src/assets/products/<slug>.jpg` (5:4, ideally 1200x960). No code change.
- Add a product: put the photo in `src/assets/products/`, then add one line in `src/data/products.js`:
  `item(55, 'zinger-burger', 'Zinger Burger', 'Burgers', 650, 'Crispy and spicy.'),`
  Use a unique id and an exact category name.
- Different file name or format: `item(55, 'zinger-burger', ..., false, 'my-photo.png')`.
- A missing file shows `placeholder.svg`.
