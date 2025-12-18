function getPoints(value) {
    switch (value) {
        case 'nice':
            return 1;
        case 'naughty':
            return -1;
        default:
            return -1;
    }
}

function checkNaughtyOrNice() {
    const question1 = document.getElementById("question1").value;
    const question2 = document.getElementById("question2").value;
    const question3 = document.getElementById("question3").value;
    const question4 = document.getElementById("question4").value;
    const question5 = document.getElementById("question5").value;

    const score = getPoints(question1) + getPoints(question2) + getPoints(question3) + getPoints(question4) + getPoints(question5);

    if (score > 2.5) {
        alert("Ho Ho Ho! On the Nice List you go!");
    } else {
        alert("Slow your role, naughty list you go!");
    }
}