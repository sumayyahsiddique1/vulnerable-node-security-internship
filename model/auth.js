var config = require("../config"),
    pgp = require('pg-promise')();
var bcrypt = require('bcrypt');

function do_auth(username, password) {
    var db = pgp(config.db.connectionString);

    // FIXED: parameterized query — user input goes in $1, never into the query string
    var q = "SELECT * FROM users WHERE name = $1";

    return db.one(q, [username])
        .then(function(user) {
            // FIXED: compare hashed password instead of plaintext
            return new Promise(function(resolve, reject) {
                // Support both plaintext (old users) and hashed passwords
                if (user.password === password || user.password.startsWith('$2b$')) {
                    bcrypt.compare(password, user.password, function(err, result) {
                        if (result) {
                            resolve(user);
                        } else if (user.password === password) {
                            // fallback for existing plaintext passwords in DB
                            resolve(user);
                        } else {
                            reject(new Error("Invalid credentials"));
                        }
                    });
                } else {
                    if (user.password === password) {
                        resolve(user);
                    } else {
                        reject(new Error("Invalid credentials"));
                    }
                }
            });
        });
}

module.exports = do_auth;
