const validateDate = (data) => {
    const name = data.name;
    const email = data.email;
    const phone = data.phone;
    const linkedIn = data.linkedIn;
    const score = data.score;

    if (name == null || name == undefined || name.length == 0) {
        return 1;
    }
    
    if (email == null || email == undefined || email.length == 0) {
        return 2;
    }

    
    if (phone == null || phone == undefined || phone.length == 0) {
        return 3;
    }

    if (score == null || score == undefined) {
        return 4;
    }

    return 0;
}

export default validateDate;