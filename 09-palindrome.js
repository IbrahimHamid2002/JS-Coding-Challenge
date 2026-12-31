import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

// const isPalindrome = (text) => {
//     const cleaned = text.toLowerCase().replace(/\s+/g, "");
//     let left = 0;
//     let right = cleaned.length - 1;

//     while (left < right) {
//         if (cleaned[left] !== cleaned[right]) {
//             return false;
//         }
//         left++;
//         right--;
//     }
//     return true;
// };

const isPalindrome = (text) => {
    const cleaned = text.toLowerCase().replace(/\s+/g, "");
    for (let i = 0; i < Math.floor(cleaned.length / 2); i++) {
        if (cleaned[i] !== cleaned[cleaned.length - 1 - i]){
            return false;
        }
    }
    return true;
};


const rl = readline.createInterface({ input, output });
console.log("Palindrome checker (write 'exit' to stop execution!)");

while (true) {
    const text = await rl.question("Enter string: ");
    if (text === "" || text === "exit") {
        break;
    }
    console.log(isPalindrome(text));
}

rl.close();