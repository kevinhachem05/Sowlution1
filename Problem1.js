function validateEmail(email) {
    const length = email.length;
    let atCount = 0;
    let atIndex = 0;
    let dotCountAfterAt = 0;
    
    if (length > 257) { 
        return false;
    }
  
    for (let i = 0; i < length; i++) {  
        if (email[i] === '@') {
            atCount++;
            atIndex = i;
        }
    }
    
    if (atCount !== 1) { 
        return false;
    }
    
    if (atIndex === 0 || atIndex === length - 1) { 
        return false;
    }
    
    if (atIndex + 1 < length && email[atIndex + 1] === '.') { 
        return false; 
    }
    
    for (let i = atIndex + 1; i < length; i++) {
        if (email[i] === '.') {
            dotCountAfterAt++;
        }
    }
    
    if (dotCountAfterAt < 1) {
        return false;
    }
    
    if (email[length - 1] === '.') {
        return false;
    }
    
    return true;
}



console.log("Email Validation Results jhondoe@gmail.com:", validateEmail("jhon@doe@gmail.com"))
console.log("Email Validation Results jhon@doe@gmail.com:", validateEmail("jhon@doe@gmail.com"));
console.log("Email Validaiton Results john@gmail.c", validateEmail("jhon@gmail.c"));
console.log("Email Validation Results john@.com", validateEmail("jhon@.com"));





