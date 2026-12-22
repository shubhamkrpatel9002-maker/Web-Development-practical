const form = document.getElementById("marksForm");
const errorBox = document.getElementById("error");
const resultBox = document.getElementById("result");
form.addEventListener("submit", function (event) {
 event.preventDefault();
 errorBox.textContent = "";
 resultBox.textContent = "";
 const name = document.getElementById("studentName").value.trim();
 const markInputs = [
 document.getElementById("subject1"),
 document.getElementById("subject2"),
 document.getElementById("subject3"),
 document.getElementById("subject4"),
 document.getElementById("subject5")
 ];
 if (name === "") {
 errorBox.textContent = "Please enter the student's name.";
 return;
 }
 const marks = [];
 for (const input of markInputs) {
 if (input.value.trim() === "") {
 errorBox.textContent = "Please enter marks in all five subjects.";
 return;
 }
 const mark = Number(input.value);
 if (!Number.isFinite(mark) || mark < 0 || mark > 100) {
 errorBox.textContent = "Each subject mark must be between 0 and 100.";
 return;
 }
 marks.push(mark);
 }
 const total = marks.reduce((sum, mark) => sum + mark, 0);
 const percentage = total / marks.length;
 let grade;
 if (percentage >= 90) grade = "A+";
 else if (percentage >= 80) grade = "A";
 else if (percentage >= 70) grade = "B";
 else if (percentage >= 60) grade = "C";
 else if (percentage >= 40) grade = "D";
 else grade = "F";
 resultBox.innerHTML = `
 <h2>Student Result</h2>
 <p><strong>Name:</strong> ${escapeHTML(name)}</p>
 <p><strong>Total:</strong> ${total} / 500</p>
 <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
 <p><strong>Grade:</strong> ${grade}</p>
 `;
});
function escapeHTML(value) {
 return value.replace(/[&<>"']/g, function (character) {
 const entities = {
 "&": "&amp;", "<": "&lt;", ">": "&gt;",
 '"': "&quot;", "'": "&#39;"
 };
 return entities[character];
 });
}