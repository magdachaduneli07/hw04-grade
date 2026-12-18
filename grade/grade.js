// grade for a score from 0 to 100
const score = 100;
let grade;
let result;
if (score >= 91) {
    grade = "A";
} else if (score >= 81){
    grade = "B";
}  else if (score >= 71){
    grade = "C";
}  else if (score >= 61){
    grade = "D";
}  else if (score >= 51){
    grade = "E";
} else {
    grade = "F";
}
if (score >= 51) {
    result = "passed";
} else {
    result = "not passed";
}
console.log("score:", score);
console.log("grade:", grade);
console.log("result:", result);

switch (grade) {
    case "A":
        console.log("Excellent");
        break;
    case "B":
        console.log("very Good");
        break;
    case "C":
        console.log("Good");
        break;
    case "D":
        console.log("you need to improve"); 
        break;
    case "E":
        console.log("you need to work hard");
        break;
    case "F":
        console.log("you failed");
        break;
    default:
        console.log("invalid grade");
}