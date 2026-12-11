

THIS IS OPENSOURCE PROJECT PLEASE EDIT THE CONTENT IN THE INDEX.html WITH YOUR WRITING TO USEIT


for live

Install gh-pages: Run this command in your project terminal:

Bash
npm install gh-pages --save-dev
Update package.json:

Add a homepage field at the top level:

JSON
"homepage": "https://Gokulovasan.github.io/your-repo-name",
Add these scripts under "scripts":

JSON
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
(Note: replace dist with build if using Create React App instead of Vite).

Deploy:

Bash
npm run deploy
