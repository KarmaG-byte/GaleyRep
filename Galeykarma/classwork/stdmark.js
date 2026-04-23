const students = ["Alice", "Bob", "Charlie", "Diana", "Ethan", "Fiona"];
const marks = [82, 45, 91, 67, 38, 74];
const passMark = 50;

//task 1

for (let i = 0; i < students.length; i++) {
  console.log(`${students[i]}: ${marks[i]}`);
}
//task 2
function classAvg(arr) {
  let total = 0;

  for (let mark of arr) {
    total += mark;
  }

  return total / arr.length;
}

const avg = classAvg(marks);

console.log("Class Average: ",avg.toFixed(2))

//task 4
function highscore(std, marks) {
  let highIndex = 0;

  for (let i = 0; i < marks.length; i++) {
    if (marks[i] > marks[highIndex]) {
      highIndex = i;
    }
  }
  
  return `Top Student: ${std[highIndex]} with ${marks[highIndex]} marks`;
}
console.log(highscore(students, marks));

//task 5 pass/fail
const results = students.map((student, index) => {
  const status = marks[index] >= passMark ? "PASS" : "FAIL";
  return `${student}: ${marks[index]} - ${status}`;
});

results.forEach((result) => {
  console.log(result);
});

const failingMarks = marks.filter(mark => mark < passMark);

const failingNames = students.filter((student, index) => {
    return marks[index] < passMark;
});

console.log("Failing Marks:", failingMarks);
console.log("Failing Students:", failingNames);

//task 6 add/remove
students.push('Grace');
marks.push(88);

students.unshift('Zara');
marks.unshift(55);

students.pop();
marks.pop();

console.log("Updated Students:", students);
console.log("Updated Marks:", marks);

console.log("Is Charlie in the class?", students.includes('Charlie'));

//task 7 grade calculator
// const marks = [82, 45, 91, 67, 38, 74];
function  getGrade(mark){
    if(90<mark&&mark<100)return'A';
    else if(75<mark&&mark<90) return 'B';
    else if(50<mark&&mark<75) return 'C';
    else return 'F';
}
const grades = marks.map(mark=>getGrade(mark));
let index = 0;

for (let student of students) {
    console.log(`${student}: ${marks[index]} - Grade: ${grades[index]}`);
    index++;
}
//task 8 Summary Report
function generateReport(std,mark,passMark=50){
  console.log("====CLASS REPORT====");
  console.log("No. of Students: ",std.length);
  console.log("Class Average: ", avg.toFixed(2) );
  let pass=0;
  let fail = 0;
  for (result in results){
    if (results.status==='PASS'){
      pass++;
    }else{
      fail++;
    }
  }
  console.log(`No. of Fails: ${fail} and No of pass: ${pass}`)
  
  for (let std in students){
    const name = students[std];
    const mark = marks[std];
    const grade = getGrade(mark);

    console.log(`${name}: ${mark} || grade: ${grade}`);
  }
}
console.log(generateReport(students,marks,passMark));


