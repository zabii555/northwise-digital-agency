# Northwise agency website
Requires Node.js 18+.

    npm install
    npm run images   # optional: save the Unsplash photos into public/images
    npm run dev      # open the URL shown (usually http://localhost:5173)
    npm run build    # production files in dist/

Before showing clients, replace the sample company names, statistics, testimonials,
projects, email, phone (src/data.js, src/App.jsx, src/components/Contact.jsx).
The contact form validates in the browser and opens the visitor's email app.
