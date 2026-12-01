import crypto from "node:crypto";
const pw = process.argv[2];
if (!pw) { console.log("Pakai: node hash.mjs PASSWORD_BARU"); process.exit(1); }
const salt = crypto.randomBytes(16).toString("hex");
console.log('const SALT = "' + salt + '";');
console.log('const HASH = "' + crypto.scryptSync(pw, salt, 32).toString("hex") + '";');
