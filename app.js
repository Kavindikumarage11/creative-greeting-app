const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware to handle POST data (it parses the form data)
app.use(express.urlencoded({ extended: true }));

// 1. Serve the "Welcome" page (GET request to home)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. Handle the Form Submission (POST request)
app.post('/submit-name', (req, res) => {
    const name = req.body.userName; // This matches the 'name' attribute in your HTML input
    
    if (name) {
        // Redirect to the greeting page and pass the name as a GET query parameter
        res.redirect(`/greeting?user=${encodeURIComponent(name)}`);
    } else {
        res.redirect('/');
    }
});

// 3. The Greeting Page (GET request with Query Parameter)
app.get('/greeting', (req, res) => {
    const userName = req.query.user; // Get the name from the URL
    
    // Send back a creative response page
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Hello, ${userName}!</title>
            <style>
                body {
                    background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
                    height: 100vh;
                    margin: 0;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-family: sans-serif;
                    color: white;
                }
                .glass-card {
                    background: rgba(255, 255, 255, 0.15);
                    backdrop-filter: blur(10px);
                    padding: 50px;
                    border-radius: 20px;
                    border: 1px solid rgba(255, 255, 255, 0.18);
                    text-align: center;
                    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
                }
                h1 { font-size: 3rem; margin-bottom: 20px; }
                a {
                    text-decoration: none;
                    color: #ffcc33;
                    font-weight: bold;
                    border: 2px solid #ffcc33;
                    padding: 10px 20px;
                    border-radius: 50px;
                    transition: 0.3s;
                }
                a:hover { background: #ffcc33; color: #333; }
            </style>
        </head>
        <body>
            <div class="glass-card">
                <h1>Hello, ${userName}! ✨</h1>
                <p>Welcome to the application.</p>
                <br><br>
                <a href="/">Go Back</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});