// JavaScript to add text content dynamically
const contentDiv = document.getElementById('content');
const text = `
  <h1>Welcome to My Simple Text Page</h1>
  <p>This page displays only text content when you open the URL.</p>
  <p>You can customize this text as you like.</p>
`;
contentDiv.innerHTML = text;