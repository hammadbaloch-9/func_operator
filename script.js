function checkResult(marksArray) {
    for (var i = 0; i < marksArray.length; i++) {

        var marks = marksArray[i];

        
        if (marks >= 50 && marks <= 100) {
            console.log("Marks: " + marks + " → Pass");
        } 
        else if (marks < 50 && marks >= 0) {
            console.log("Marks: " + marks + " → Fail");
        } 
        else {
            console.log("Marks: " + marks + " → Invalid");
        }
    }
}

var studentMarks = [85, 40, 60, 30, 130, -5];


checkResult(studentMarks);