function getStudentSummary(student) {
    const scores = student.listMonhoc.map(item => item.score);
    const avgScore = +(scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2);

    let rank = "";
    if (avgScore >= 8.5) {
        rank = "Học sinh giỏi";
    } else if (avgScore >= 7) {
        rank = "Học sinh khá";
    } else if (avgScore >= 5) {
        rank = "Học sinh trung bình";
    } else {
        rank = "Học sinh yếu";
    }

    let bestSubject = student.listMonhoc[0];
    let weakestSubject = student.listMonhoc[0];

    for (const subject of student.listMonhoc) {
    if (subject.score > bestSubject.score) {
      bestSubject = subject;
    }
    if (subject.score < weakestSubject.score) {
      weakestSubject = subject;
    }
  }

    console.log(`${student.name} is ${student.age} years old.`);
  console.log(`Average score: ${avgScore} -> ${rank}`);
  console.log(`Best subject: ${bestSubject.subject} (${bestSubject.score})`);
  console.log(`Weakest subject: ${weakestSubject.subject} (${weakestSubject.score})`);
}

const student = {
  name: "Dev",
  age: 20,
  listMonhoc: [
    { subject: "Math", score: 9 },
    { subject: "English", score: 7.5 },
    { subject: "Physics", score: 6 },
    { subject: "Literature", score: 8.5 }
  ]
};

getStudentSummary(student);
