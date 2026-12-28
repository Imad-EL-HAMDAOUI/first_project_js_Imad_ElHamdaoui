let hello = prompt("Welcome to Bank Application!\n\nChoose an option:\n1. Sign up\n2. Logi\n3. Change password")

let i = 0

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











let valide = "false"
let users = []

if (hello == 1) {
    let full_Name = ""
    let email = ""
    let age = ""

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
        let age = prompt("dakhl l'age dyalk")

        if (age != null && age.length < 3 && /^[0-9]+$/.test(age) && emailspace(age)) {
            alert("good")
            valide = "true"
        } else {
            alert("age ghalet, 3awed")
        }
    }
    valide = "false"
    while (valide == "false") {
       let password = prompt("dakhl password")

        if (emailspace(password) && ) {
            alert("good")
            valide = "true"
        } else {
            alert("age ghalet, 3awed")
        }
    }

    users.push({ name: full_Name, email: email, age: age })
    console.log(users)
}
 else if (hello == 2) {
    console.log("finsq");
} else if (hello == 3) {
    console.log("find");
} else {
    
}






// while (i) {
//         let email = prompt("dakhl l email dyalk")
//         let age = prompt("dakhl l'age dyalk")
//         let password = prompt("dakhl password")
//         let password_confirm = prompt("confirme l password")
//         i++
//     }