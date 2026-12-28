let hello = prompt("Welcome to Bank Application!\n\nChoose an option:\n1. Sign up\n2. Logi\n3. Change password")

let i = 0

function startsWithCapitalLetter(nom) {
    let words = nom.split(" ");

    return words.every(word =>
        word[0] >= "A" && word[0] <= "Z"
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


let valide = "false"


if (hello == 1) {
    while (valide == "false") {
    let full_Name = prompt("dakhl smitk l kamla")
    
    if (space(full_Name) && startsWithCapitalLetter(full_Name) && tol(full_Name) >= 5 && /^[a-zA-Z ]+$/.test(full_Name)) {
        alert("good")
        valide = "true"
    } else {
        alert("smiya ghalta, 3awed")
    }
    while (valide == "false") {
        let email = prompt("dakhl l email dyalk")
    
    if (email === null) {
        break
    }
    
    if (space(full_Name) && startsWithCapitalLetter(full_Name) && tol(full_Name) >= 5 && /^[a-zA-Z ]+$/.test(full_Name)) {
        alert("good")
        valide = "true"
    } else {
        alert("smiya ghalta, 3awed")
    }
    }
}
while (i) {
        let email = prompt("dakhl l email dyalk")
        let age = prompt("dakhl l'age dyalk")
        let password = prompt("dakhl password")
        let password_confirm = prompt("confirme l password")
        i++
    }
    
} else if (hello == 2) {
    console.log("finsq");
} else if (hello == 3) {
    console.log("find");
} else {
    
}