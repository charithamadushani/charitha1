const os = require("os");

console.log("Operating system:", os.platform());
console.log("architecture:", os.arch());
console.log("Release", os.release());
console.log("Host Name", os.hostname());

console.log("No of CPUs:", os.cpus().length);
console.log("CPU Model:" , os.cpus().length);
console.log("CPU speed:" , os.cpus().length);

console.log("Total Memory:", os.totalmem());
console.log("Free Memory:" , os.freemem());


console.log("Network Interfaces:" , os.networkInterfaces());

console.log("Uptime:" , os.uptime().length + " Seconds");

console.log("Temporary Directory:" , os.tmpdir());
console.log("Home Directory:" , os.homedir());
console.log("Environment Variables:" , process.env);

const fs= require("fs");

const tmpFile = os.tmpdir() + "/temp.txt";
fs.writeFileSync(tmpFile, "This is a temporary file.");
console.log("Temporary File created.", tmpFile);

console.log("Current User:" , os.userInfo().username);



