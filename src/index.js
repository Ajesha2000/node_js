require("dotenv").config();

const path = require("path");
const fs = require("fs");

console.log("PORT=", process.env.PORT);

console.log("argv=", process.argv);

console.log("path=", path.join(__dirname, "..", __filename));
console.log("path=", path.resolve(__dirname, "..", __filename));
console.log("path=", path.parse(__dirname));

const siteUrl = "https://www.youtube.com/watch?v=243pQXC5Ebs&t=1s";
const url = new URL(siteUrl);
console.log(url);

/*fs.mkdirSync(path.resolve(__dirname, "dir", "dir1"), { recursive: true });

fs.mkdir(path.resolve(__dirname, "dir", "dir1"), { recursive: true }, (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("ok");
});*/

fs.rmdir(path.resolve(__dirname, "dir", "dir1"), { recursive: true }, (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("ok");
});

fs.writeFile(path.resolve(__dirname, "text.txt"), "qwerqewr", (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("ok");
});

fs.appendFile(path.resolve(__dirname, "text.txt"), "qwerqewr", (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("ok");
});

process.exit();
