# GreenKart E2E Test Plan

**Overview:**
Test plan for GreenKart (https://rahulshettyacademy.com/seleniumPractise/#/), an online vegetable and fruit store. Covers product listing, search, cart, checkout, navigation, and edge cases.

---

## 1. Product Listing & Search
### 1.1 Display all products with correct details
- Verify all products are displayed with correct name, price, and image.

### 1.2 Search for a product
- Enter a product name in the search box.
- Only matching products are shown.

### 1.3 Search with no results
- Enter a non-existent product name in the search box.
- No products are shown.

---

## 2. Product Quantity & Add to Cart
### 2.1 Increment and decrement product quantity
- Click + and - for a product.
- Quantity updates correctly.

### 2.2 Add product to cart
- Click 'ADD TO CART' for a product.
- Cart count updates.

### 2.3 Add multiple products to cart
- Add several products to cart.
- All selected products are in the cart.

---

## 3. Cart Functionality
### 3.1 View cart contents
- Open cart.
- All added products and quantities are shown.

### 3.2 Remove product from cart
- Remove a product from cart.
- Product is removed from cart.

### 3.3 Update quantity in cart
- Change quantity in cart.
- Total price updates accordingly.

---

## 4. Checkout Flow
### 4.1 Proceed to checkout
- Go to cart and proceed to checkout.
- Checkout page is displayed.

### 4.2 Place order
- Fill in required details and place order.
- Order confirmation is shown.

---

## 5. Navigation & Links
### 5.1 Navigate to Top Deals
- Click 'Top Deals' link.
- Offers page is displayed.

### 5.2 Navigate to Flight Booking
- Click 'Flight Booking' link.
- External flight booking page opens.

### 5.3 Open cart from icon
- Click cart icon.
- Cart page opens.

---

## 6. Edge Cases & Error Handling
### 6.1 Add more items than available
- Try to add more items than available (if possible).
- Appropriate error or limit is enforced.

### 6.2 Checkout with empty cart
- Try to checkout with empty cart.
- Checkout is not allowed or error is shown.

### 6.3 Search with special characters
- Enter special characters in search box.
- No products are shown or error is handled gracefully.

---

## 7. UI & Accessibility
### 7.1 Keyboard navigation
- Navigate using keyboard only.
- All buttons and links are accessible.

### 7.2 Image alt text
- Inspect product images.
- All images have alt text.
