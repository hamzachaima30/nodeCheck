const generator = require("generate-password");
function generatePassword() {
    const password = generator.generate({
        length: 15,
        numbers: true,
        symbols: true,
        uppercase: true,
        lowercase: true,});
console.log("Mot de passe généré :", password);}
setInterval(generatePassword,2000)