function calculate() {

    let t = Number(document.getElementById("tamil").value);
    let e = Number(document.getElementById("english").value);
    let m = Number(document.getElementById("maths").value);
    let s = Number(document.getElementById("science").value);
    let so = Number(document.getElementById("social").value);

    let total = t + e + m + s + so;
    let avg = total / 5;

    let grade;

    if (avg >= 90) {
        grade = "A";
    }


    else if (avg >= 75) {
        grade = "B";
    }


    else if (avg >= 60) {
        grade = "C";
    }


    else if (avg >= 40) {
        grade = "D";
    }


    else {
        grade = "Fail";
    }



    document.getElementById("result").innerHTML =
        "Total: " + total +
        "<br>Average: " + avg +
        "<br>Grade: " + grade;


        
}