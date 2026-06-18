const bcrypt = require('bcryptjs');

const hashFromDb = '$2a$10$wNqV/vTDElM11Nto0uGj/OTu9T2t5wQ8XyNn7/3J9y1vN2B.1G';
const passwordInput = '123456';

const isMatch = bcrypt.compareSync(passwordInput, hashFromDb);
console.log('Apakah password cocok?', isMatch);
