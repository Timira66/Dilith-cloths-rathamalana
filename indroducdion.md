📁 Project Folder Structure
dilith-cloths/
│
├── index.html
├── about.html
├── gallery.html
├── contact.html
├── style.css
├── script.js
│
└── images/
      ├── logo.png
      ├── dress1.jpg
      ├── top1.jpg
      ├── jeans1.jpg
      ├── bag1.jpg

🎨 Theme Color

Consistent Background Color: #f4e9e1 (Soft Fashion Cream)

1️⃣ style.css
/* Global Styles */
body {
    margin: 0;
    font-family: Arial, sans-serif;
    background-color: #f4e9e1;
}

header {
    background-color: #8b3a3a;
    color: white;
    padding: 15px 0;
    text-align: center;
}

nav {
    background-color: #a05252;
    padding: 10px;
    text-align: center;
}

nav a {
    color: white;
    text-decoration: none;
    margin: 0 15px;
    font-weight: bold;
}

nav a:hover {
    color: #ffd700;
}

.container {
    padding: 40px;
    text-align: center;
}

.products img {
    width: 200px;
    margin: 10px;
    border-radius: 10px;
}

footer {
    background-color: #8b3a3a;
    color: white;
    text-align: center;
    padding: 15px;
    margin-top: 40px;
}

table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
}

table, th, td {
    border: 1px solid #555;
}

th {
    background-color: #a05252;
    color: white;
}

th, td {
    padding: 10px;
    text-align: center;
}

form {
    width: 60%;
    margin: auto;
    text-align: left;
}

input, textarea, select {
    width: 100%;
    padding: 8px;
    margin: 10px 0;
}

button {
    padding: 10px 20px;
    background-color: #8b3a3a;
    color: white;
    border: none;
    cursor: pointer;
}

button:hover {
    background-color: #a05252;
}

2️⃣ index.html (Home Page)
<!DOCTYPE html>
<html>
<head>
    <title>Dilith Cloths - Home</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>Dilith Cloths</h1>
    <p>Style Redefined. Fashion Elevated.</p>
</header>

<nav>
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="gallery.html">Collection</a>
    <a href="contact.html">Contact</a>
</nav>

<div class="container">
    <h2>Welcome to Dilith Cloths</h2>
    <p>We bring you the latest trends in fashion with premium quality and affordable prices.</p>

    <h3>Best Selling Items</h3>
    <div class="products">
        <img src="images/dress1.jpg">
        <img src="images/top1.jpg">
        <img src="images/jeans1.jpg">
    </div>
</div>

<footer>
    <p>📍 Colombo, Sri Lanka | 📞 +94 71 123 4567 | ✉ dilithcloths@gmail.com</p>
    <p>© 2026 Dilith Cloths. All Rights Reserved.</p>
</footer>

</body>
</html>

3️⃣ about.html (About Page)
<!DOCTYPE html>
<html>
<head>
    <title>Dilith Cloths - About</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>Dilith Cloths</h1>
</header>

<nav>
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="gallery.html">Collection</a>
    <a href="contact.html">Contact</a>
</nav>

<div class="container">
    <h2>About Us</h2>
    <p><strong>Our History:</strong> Founded in 2024, Dilith Cloths started as a small boutique and grew into a recognized fashion brand.</p>
    <p><strong>Vision:</strong> To become Sri Lanka’s leading fashion destination.</p>
    <p><strong>Mission:</strong> Provide stylish, high-quality clothing at affordable prices.</p>
    <p><strong>Values:</strong> Quality, Customer Satisfaction, Innovation, Integrity.</p>
</div>

<footer>
    <p>📍 Colombo, Sri Lanka | 📞 +94 71 123 4567</p>
    <p>© 2026 Dilith Cloths</p>
</footer>

</body>
</html>

4️⃣ gallery.html (Collection & Catalog Page)
<!DOCTYPE html>
<html>
<head>
    <title>Dilith Cloths - Collection</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>Dilith Cloths</h1>
</header>

<nav>
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="gallery.html">Collection</a>
    <a href="contact.html">Contact</a>
</nav>

<div class="container">
    <h2>Our Collection</h2>

    <img src="images/dress1.jpg" width="200">
    <img src="images/top1.jpg" width="200">
    <img src="images/jeans1.jpg" width="200">
    <img src="images/bag1.jpg" width="200">

    <h2>Product Catalog</h2>

    <table>
        <tr>
            <th>Item Code</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Available Sizes</th>
        </tr>
        <tr>
            <td>DC01</td>
            <td>Floral Dress</td>
            <td>Elegant summer dress</td>
            <td>LKR 4500</td>
            <td>S, M, L</td>
        </tr>
        <tr>
            <td>DC02</td>
            <td>Casual Top</td>
            <td>Comfort cotton top</td>
            <td>LKR 2500</td>
            <td>S, M, L, XL</td>
        </tr>
    </table>

    <h2>Size Chart</h2>
    <table>
        <tr>
            <th>Size</th>
            <th>Chest (inches)</th>
            <th>Waist (inches)</th>
        </tr>
        <tr>
            <td>S</td>
            <td>34</td>
            <td>28</td>
        </tr>
        <tr>
            <td>M</td>
            <td>36</td>
            <td>30</td>
        </tr>
        <tr>
            <td>L</td>
            <td>38</td>
            <td>32</td>
        </tr>
    </table>

</div>

<footer>
    <p>© 2026 Dilith Cloths</p>
</footer>

</body>
</html>

5️⃣ contact.html (Contact Page)
<!DOCTYPE html>
<html>
<head>
    <title>Dilith Cloths - Contact</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>Dilith Cloths</h1>
</header>

<nav>
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="gallery.html">Collection</a>
    <a href="contact.html">Contact</a>
</nav>

<div class="container">
    <h2>Contact Us</h2>

    <form>
        <label>Name:</label>
        <input type="text" required>

        <label>Email:</label>
        <input type="email" required>

        <label>Subject:</label>
        <input type="text">

        <label>Message:</label>
        <textarea rows="5"></textarea>

        <label>Preferred Contact Method:</label><br>
        <input type="checkbox"> Email
        <input type="checkbox"> Call
        <input type="checkbox"> Text

        <label>Purpose of Inquiry:</label>
        <select>
            <option>General Inquiry</option>
            <option>Order Status</option>
            <option>Product Inquiry</option>
            <option>Feedback/Suggestions</option>
            <option>Other</option>
        </select>

        <br><br>
        <button type="reset">Reset</button>
        <button type="submit">Submit</button>
    </form>

</div>

<footer>
    <p>📞 +94 71 123 4567 | dilithcloths@gmail.com</p>
</footer>

</body>
</html>

✅ This Website Includes:

✔ 4 Web Pages
✔ Consistent Header + Navbar + Footer
✔ CSS Styling
✔ Gallery Images
✔ HTML Tables for Catalog & Size Chart
✔ Contact Form with Dropdown + Checkboxes
✔ Professional Theme