let readLineSync = require("readline-sync");
let kuler = require("kuler");

let score = 0;

let userName = readLineSync.question("What's your name - ");
console.log(kuler(`Hello ${userName}, Welcome to quizifier`, '#dc2626'));

// Creating Dataset
const database = {
    data: [
                {
                    question: `let a = {}, b = {} console.log(a == b) console.log(a === b)`,
                    options: {
                        a: 'false false',
                        b: 'false true',
                        c: 'true false',
                        d: 'true true'
                    },
                    correctAnswer: 'a'
                },
                {
                    question: `Object.assign(target, source) creates which type of copy`,
                    options: {
                        a: 'Deep Copy',
                        b: 'Shallow Copy',
                        c: 'Nested Copy',
                        d: 'Creates a new reference'
                    },
                    correctAnswer: 'b'
                },
                {
                    question: `Is method chaining possible with forEach?`,
                    options: {
                        a: 'Yes',
                        b: 'No'
                    },
                    correctAnswer: 'b'
                }
            ]
    
}

// Creating leaderboard data
const leaderBoard = {
    data: [
        {
            name: "Ashish",
            score: 1
        },
        {
            name: "John",
            score: 2
        },
        {
            name: "Alice",
            score: 3
        }
    ]
}

function playGame(userAnswer, correctAnswer) {
    if(userAnswer === correctAnswer) {
        console.log(kuler("Correct Answer", '#10B981')); 
        score++;       
    } else {
        console.log(kuler("Wrong Answer", '#EF4444'));   
        console.log(kuler(`Correct Answer is ${correctAnswer}`, '#3B82F6'));     
    }
}

function showQuestionAndOptions(database) {
    for(let i = 0; i < database.data.length; i++) {
        console.log(`\nQ${i + 1} - ${database.data[i].question} \n`);

        for(let key in database.data[i].options) {
            console.log(`${key} - ${database.data[i].options[key]}`);
        }

        let userAnswer = readLineSync.question(`Enter your answer - (a/b/c/d) - `).toLowerCase();

        playGame(userAnswer, database.data[i].correctAnswer);
    }
}

function showLeaderBoard(leaderBoard) {
    leaderBoard.data.push({name: userName, score: score});
    let sortedScoreList = leaderBoard.data.sort((a, b) => b.score - a.score);
    console.log(kuler(`\nCheck your position on the leader board🚀`, '#FCD34D'));
    for(let leader of sortedScoreList) {
        console.log(`${leader.name} - Score: ${leader.score}`);
    }
}

showQuestionAndOptions(database);
console.log(`\nYour Score is: ${score}`);
showLeaderBoard(leaderBoard);

