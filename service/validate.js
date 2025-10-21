const validateCreditCard = text => {
    const pattern = /^[0-9]{8,16}$/;
    return pattern.test(text);
}

const validateDate1 = text => {
    const pattern = /^(0[1-9]|1\d|2\d|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/;
    return pattern.test(text);
}

const validateDate2 = text => {
    const pattern = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|1\d|2\d|3[01])$/;
    return pattern.test(text);
}

const validatePhoneNumber = text => {
    const pattern = /^\+\d{2}\(\d{2}\)\d{4}-\d{4}$/;
    return pattern.test(text);
}

const validateNumLess255 = text => {
    const pattern = /^[0-9]$|^[1-9]\d$|^1\d{2}$|^2[0-4]\d$|^25[0-5]$/;
    return pattern.test(text);
}

module.exports = {validateCreditCard, validateDate1, validateDate2, validatePhoneNumber, validateNumLess255};