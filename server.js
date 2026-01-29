const http = require('http');
const fs = require('fs');

// run this file with node, and access http://localhost:3000/
const server = http.createServer((req, res) => {
    console.log(req.url, req.method);

    // set header
    res.setHeader('Content-Type', 'text/html');

    let path = './pages/';
    switch (req.url) {
        case '/styles.css':
            path = './styles.css';
            res.setHeader('Content-Type', 'text/css');
            res.statusCode = 200;
            break
        case '/':
            path += 'index.html';
            res.statusCode = 200;
            break
        case '/about':
            path += 'about.html';
            res.statusCode = 200;
            break
        case '/contact':
            path += 'contact.html';
            res.statusCode = 200;
            break
        default:
            path += '404.html';
            res.statusCode = 404;
            break
    }

    // send data (html/css)
    fs.readFile(path, (err, data) => {
        if (err) {
            console.log(err);
            res.end()
        } else {
            res.end(data)
        }
    })
});

server.listen(3000, 'localhost', () => {
    console.log('listening on port 3000');
});