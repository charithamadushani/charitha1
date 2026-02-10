const path = require("path");

const joinedpath = path.join("directory", "file.txt");
console.log(joinedpath);

const absolutepath = path.resolve("relative/path", "file.js");
console.log(absolutepath);

const dirname = path.dirname("/path/to/file.txt");
console.log(dirname);

const basename = path.basename("/path/to/file.txt");
console.log(basename);

const extname = path.extname("/path/to/file.txt");
console.log(extname);

