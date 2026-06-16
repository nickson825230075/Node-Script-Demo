const fs = require('fs');

const content = 'Hello from Node.js!';

fs.writeFile('message.txt', content, (err) => {
    if (err) {
        console.error('Error creating file:', err);
        return;
    }

    console.log('message.txt created successfully!');
});