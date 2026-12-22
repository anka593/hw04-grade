// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;
if (score >= 91) {grade = "A";}
else if (score >= 81) {grade = "B";}
else if (score >= 71) {grade = "C";}
else if (score >= 61) {grade = "D";}
else if (score >= 51) {grade = "E";}
else {grade = "F";}
const status = score >= 51 ? "passed" : "not passed";
let result;
switch (grade) {
case "A": result = "შესანიშნავი";  break
case "B": result = "ძალიან კარგი"; break
case "C": result = "კარგი"; break
case "D": result = "დამაკმაყოფილებელი"; break
case "E": result = "გამსვლელი"; break
default: result = "ვერ ჩააბარეთ";
}
console.log(score);
console.log(grade);
console.log(status);
console.log(result);