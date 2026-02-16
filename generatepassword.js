function generatePassword(
    passwordLength,
    includeLowercase,
    includeUppercase,
    includeNumbers,
    includeSymbols
) {
    const lowercaseLetters = 'abcdefghijklmnopqrstuvwxyz';
    const uppercaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+';

    let allowed = '';
    let password = '';

    allowed += includeLowercase ? lowercaseLetters : '';
    allowed += includeUppercase ? uppercaseLetters : '';
    allowed += includeNumbers ? numbers : '';
    allowed += includeSymbols ? symbols : '';

    // Safety check
    if (allowed.length === 0) {
        return 'Please select at least one option';
    }

    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * allowed.length);
        password += allowed[randomIndex];
    }

    return password;
}

const passwordLength = 10;
const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;

const password = generatePassword(
    passwordLength,
    includeLowercase,
    includeUppercase,
    includeNumbers,
    includeSymbols
);

console.log(`Generated Password: ${password}`);
