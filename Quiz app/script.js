let questions = {


javascript:[
{
question:"Which keyword creates variable?",
options:["var","int","define","let"],
answer:"let"
},

{
question:"DOM stands for?",
options:[
"Document Object Model",
"Data Object Method",
"Document Oriented Model",
"None"
],
answer:"Document Object Model"
}

],



html:[
{
question:"HTML stands for?",
options:[
"Hyper Text Markup Language",
"High Text Language",
"Hyper Tool",
"None"
],
answer:"Hyper Text Markup Language"
}

],



css:[
{
question:"CSS is used for?",
options:[
"Logic",
"Database",
"Styling",
"Server"
],
answer:"Styling"
}

]

};



let currentQuestion = 0;
let score = 0;
let selectedQuestions = [];

let time = 10;
let timer;



let category = document.getElementById("category");
let start = document.getElementById("start");

let quiz = document.getElementById("quiz");

let question = document.getElementById("question");

let options = document.getElementById("options");

let next = document.getElementById("next");

let timerBox = document.getElementById("timer");

let scoreBox = document.getElementById("score");



// Start Quiz

start.onclick = ()=>{


    selectedQuestions =
    questions[category.value];


    currentQuestion = 0;
    score = 0;


    quiz.style.display="block";


    showQuestion();

};



// Show Question

function showQuestion(){


    clearInterval(timer);


    time = 10;


    timer = setInterval(()=>{


        time--;

        timerBox.innerHTML =
        "Time: "+time;


        if(time==0){

            nextQuestion();

        }


    },1000);



    let q = selectedQuestions[currentQuestion];


    question.innerHTML =
    q.question;


    options.innerHTML="";



    q.options.forEach(option=>{


        let btn=document.createElement("button");


        btn.innerHTML=option;


        btn.className="option";


        btn.onclick=()=>{


            if(option == q.answer){

                score++;

            }


        };


        options.appendChild(btn);


    });


}



// Next

next.onclick=()=>{

    nextQuestion();

};



function nextQuestion(){


    clearInterval(timer);


    currentQuestion++;


    if(currentQuestion < selectedQuestions.length){

        showQuestion();

    }

    else{


        quiz.style.display="none";


        scoreBox.innerHTML =
        `Your Score: ${score}`;

    }

}