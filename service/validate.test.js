const {validateCreditCard, validateDate1, validateDate2, validatePhoneNumber, validateNumLess255} = require('./validate');
const {describe, test, expect} = require('@jest/globals');


describe('validateCreditCard', () => {
    test('should return true if CreditCard is provided', () => {
        expect(validateCreditCard('4088655545672345')).toBe(true);
        expect(validateCreditCard('40886555')).toBe(true);
        expect(validateCreditCard('408865552345')).toBe(true);
    });
    test('should return false if CreditCard is not provided', () => {
        expect(validateCreditCard('40886555456723451')).toBe(false);
        expect(validateCreditCard('A088B55545672345')).toBe(false);
        expect(validateCreditCard('4088655545!723451')).toBe(false);
        expect(validateCreditCard('40886555456723451cd')).toBe(false);
        expect(validateCreditCard('4088451')).toBe(false);

    })
});

describe('validateDate1', () => {
    test('should return true if date1 is provided', () => {
        expect(validateDate1('30.08.1979')).toBe(true);
        expect(validateDate1('01.12.2079')).toBe(true);
    })
    test('should return false if date1 is not provided', () => {
        expect(validateDate1('30081979')).toBe(false);
        expect(validateDate1('33.12.1979')).toBe(false);
        expect(validateDate1('31.13.1979')).toBe(false);
        expect(validateDate1('31.12.20791')).toBe(false);
        expect(validateDate1('31-12-2079')).toBe(false);
        expect(validateDate1('310.2.2079')).toBe(false);
        expect(validateDate1('31/13/1979')).toBe(false);
    })
})

describe('validateDate2', () => {
    test('should return true if date2 is provided', () => {
        expect(validateDate2('1979-08-30')).toBe(true);
        expect(validateDate2('2079-12-31')).toBe(true);
    })
    test('should return false if date2 is not provided', () => {
        expect(validateDate2('1979-08-301')).toBe(false);
        expect(validateDate2('1979-13-30')).toBe(false);
        expect(validateDate2('1979-12-32')).toBe(false);
        expect(validateDate2('1979-12-311')).toBe(false);
        expect(validateDate2('1979-12/31')).toBe(false);
        expect(validateDate2('197-12-31')).toBe(false);

    })
})

describe('validatePhoneNumber', () => {
    test('should return true if phoneNumber is provided', () => {
        expect(validatePhoneNumber('+97(25)5381-2010')).toBe(true);
        expect(validatePhoneNumber('+79(16)5890-0930')).toBe(true);
    })
    test('should return false if phoneNumber is not provided', () => {
        expect(validatePhoneNumber('+97(25)5381-20101')).toBe(false);
        expect(validatePhoneNumber('+79(16)589-0930')).toBe(false);
        expect(validatePhoneNumber('+o7(16)5890-0930')).toBe(false);
        expect(validatePhoneNumber('97(25)5381-20101')).toBe(false);
        expect(validatePhoneNumber('-97(25)5890-0931')).toBe(false);
        expect(validatePhoneNumber('+9(25)5890-0930')).toBe(false);
        expect(validatePhoneNumber('+97(255)5890-0930')).toBe(false);
    })
})

describe('validateNumLess255', () => {
    test('should return true if Number <= 255>', () => {
        expect(validateNumLess255('255')).toBe(true);
        expect(validateNumLess255('254')).toBe(true);
        expect(validateNumLess255('53')).toBe(true);
        expect(validateNumLess255('55')).toBe(true);
        expect(validateNumLess255('0')).toBe(true);
        expect(validateNumLess255('5')).toBe(true);
    })

    test('should return false if Number > 255', () => {
        expect(validateNumLess255('256')).toBe(false);
        expect(validateNumLess255('-257')).toBe(false);
        expect(validateNumLess255('006')).toBe(false);
        expect(validateNumLess255('259')).toBe(false);
        expect(validateNumLess255('020')).toBe(false);
        expect(validateNumLess255('00')).toBe(false);
    })
})