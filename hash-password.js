const bcrypt = require('bcrypt');

async function generateHash(password) {
  const saltRounds = 10;
  const hash = await bcrypt.hash(password, saltRounds);
  console.log("Contraseña original:", password);
  console.log("Hash generado:", hash);
}

const password = "MiNuevaContraseña123"; 
generateHash(password);
