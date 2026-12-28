function startsWithCapitalLetter(nom) {
    let words = nom.split(" ");

    return words.every(word =>
    word[0] >= "A" && word[0] <= "Z" &&
    word.slice(1) == word.slice(1).toLowerCase()
);
}

function space(rts) {
    let i = 0
    while (rts[i]) {
        i++
    }
    i--
    if (rts[0] == " " || rts[i] == " ") {
        return false
    } else {
        return true
    }
}

function tol(trs) {
    let i = 0
    let y = 0
    while (trs[i]) {
        if (trs[i] == " ") {
            i++
        } else {
            y = y + 1
            i++
        }
    }
    return y
}

function emailspace(str) {
    let i = 0
    while (str[i]) {
        if (str[i] == " ") {
            return false
        }
        i++
    }
    return true
}
function emailcheck(str) {
    let i = 0
    let y = 0
    while (str[i]) {
        if (str[i] == "@") {
            y = y + 1
        }
        i++
    }
    if (y == 1) {
        return true
    } else {
        return false
    }
}
function emailExists(email) {
    let i = 0
    while (i < users.length) {
        if (users[i].email == email) {
            return false
        }
        i++
    }
    return true
}
function symbol(str) {
    let i = 0
    let y = 0
    while (str[i]) {
        if (str[i] == "+" || str[i] == "-" || str[i] == "*" || str[i] == "#" || str[i] == "@" || str[i] == "/") {
            y = y + 1
        }
        i++
    }
    if (y >= 1) {
        return true
    } else {
        return false
    }
}
function findUser(email) {
    let i = 0
    while (i < users.length) {
        if (users[i].email == email) {
            return users[i]
        }
        i++
    }
    return null
}







let hello = ""
let i = 0




let valide = "false"
let users = []



while (true) {
    hello = prompt("Welcome to Bank Application!\n\nChoose an option:\n1. Sign up\n2. Logi\n3. Change password")        // l menu

    if (hello == 1) {
    let full_Name = ""
    let email = ""
    let age = ""
    let password = ""

    while (valide == "false") {
        full_Name = prompt("dakhl smitk l kamla")

        if (space(full_Name) && startsWithCapitalLetter(full_Name) && tol(full_Name) >= 5 && /^[a-zA-Z ]+$/.test(full_Name)) {
            alert("good")
            valide = "true"
        } else {
            alert("smiya ghalta, 3awed")
        }
    }

    valide = "false"
    while (valide == "false") {
        email = prompt("dakhl l email dyalk")
        email = email.toLowerCase()

        if (emailspace(email) && tol(email) >= 10 && emailcheck(email) && emailExists(email)) {
            alert("good")
            valide = "true"
        } else {
            alert("email ghalet, 3awed")
        }
    }
    valide = "false"
    while (valide == "false") {
        age = prompt("dakhl l'age dyalk")

        if (age != null && age.length < 3 && /^[0-9]+$/.test(age) && emailspace(age)) {
            alert("good")
            valide = "true"
        } else {
            alert("age ghalet, 3awed")
        }
    }
    valide = "false"
    while (valide == "false") {
       password = prompt("dakhl password")

        if (password != null && emailspace(password) && password.length >= 7 && symbol(password)) {
            alert("good")
            valide = "true"
        } else {
            alert("password ghalet, 3awed")
        }
    }
    let password_confirm = ""
    valide = "false"
    while (valide == "false") {
    password_confirm = prompt("confirmé l password")

    if (password_confirm == password) {
        valide = "true"
    } else {
        alert("l confermation ghalta")
    }
}
    users.push({ name: full_Name, email: email, age: age, password: password, balance: 1000, history: [] })
    console.log(users)  
    } 
    
    
    
    
    
    
    else if (hello == 2) {

        let email = prompt("dakhl l email dyalk")
if (email != null) {
    let user = findUser(email.toLowerCase())

    if (user == null) {
        alert("had l email ma kaynch")
    } else {
        let password = prompt("dakhl password")

        if (password == user.password) {
            alert("mr7ba " + user.name)

    while (true) {
        let choice = prompt("Balance: " + users.balance + " DH\n\n1. Logout\n2. Withdraw\n3. Deposit \n4. History")

        if (choice == 1) {
            break
        } else if (choice == 2) {
            let Withdraw = Number(prompt("ch7al baghi tss7ab"))
            if ((Withdraw <= users.balance) && Withdraw > 0) {
                user.balance = user.balance - Withdraw
                alert("tamat l 3amaliya bi najah")
                users.history.push("Withdraw: " + Withdraw + " DH")
            } else {
                alert("maymknch lik dir sa7b")
            }

        } else if (choice == 3) {
            let Deposit = Number(prompt("ch7al baghi deposit"))
            if (Deposit > 0 && Deposit <= 1000) {
                user.balance = user.balance + Deposit
                alert("tamat l 3amaliya bi najah")
                users.history.push("Deposit: " + Deposit + " DH")
            } else {
                alert("maymknch lik deposit")
            }

        } else if (choice == 4) {
            if (users.history.length == 0) {
                alert("makin walo")
            } else {
                alert(users.history.join("\n"))
            }
        }
}
        } else {
            alert("password ghalet")
        }
    }
}

    } else if (hello == 3) {
        let email = prompt("dakhl l email dyalk")

if (email != null && email != "exit") {
    let user = findUser(email.toLowerCase())

    if (user == null) {
        alert("had l email ma kaynch")
    } else {
        while (true) {
            let newPassword = prompt("dakhl password jdid")

            if (newPassword === null || newPassword == "exit") {
                break
            }

            if (emailspace(newPassword) && newPassword.length >= 7 && symbol(newPassword)) {
                user.password = newPassword
                alert("password tbeddel")
                break
            } else {
                alert("password ghalet, 3awed")
            }
        }
    }
}
    }
}