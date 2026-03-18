/**
 * Get formal validation for an IBAN number
 * @param iban An IBAN candidate
 * @returns wether the IBAN is formally valid
 */
export default function validate(iban) {
    const nIban = cleanInput(iban);
    const prepared = prepare(nIban);
    const rem = modulus(prepared, 97, 9);
    return rem === 1;
}
/**
 * Cleanup of input, keep only letters and numbers
 *
 * @param iban Input, can be any string, but better be an IBAN
 * @returns the IBAN without any unneded character
 */
function cleanInput(iban) {
    return iban.replace(/[^a-zA-Z0-9]+/, "");
}
/**
 * Prepare the IBAN for the modulus
 *
 * @param iban An IBAN is actually a sequence of Base 36 digits
 * @returns the same sequence but correctly ordered and with Base 10 digits
 */
function prepare(iban) {
    const swapped = `${iban.substring(4)}${iban.substring(0, 4)}`;
    let converted = "";
    for (let i = 0; i < swapped.length; i += 1) {
        converted += parseInt(swapped.charAt(i), 36);
    }
    return converted;
}
/**
 * You can calculate the modulus of a very large number by
 * dividing it into chunks and calculate the modulus of these
 * chunks.
 * Math proof available here: https://math.stackexchange.com/a/1110808
 * This is actually the generalization of the division made by hand.
 * When digits equals 1 it's exactly the case.
 * @param input A list of Base 10 digits
 * @param base The division
 * @param digits number of digits for each iteration
 * @returns
 */
function modulus(input, base, digits = 1) {
    let rem = 0;
    for (let i = 0; i < input.length; i += digits) {
        rem =
            (rem * 10 ** Math.min(input.length - i, digits) +
                Number(input.substring(i, i + digits))) %
                base;
    }
    return rem;
}
//# sourceMappingURL=IBAN.js.map