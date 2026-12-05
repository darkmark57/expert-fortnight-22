import React, { Component } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import TestQuestion from './components/TestQuestion'
import StartQuiz from './components/StartQuiz'
import QuizResults from './components/QuizResults'

export default class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isQuizStarted: false,
      questionNumber: 0,
      answers: [],
      showResults: false
    }
    this.startQuiz = this.startQuiz.bind(this)
    this.stopQuiz = this.stopQuiz.bind(this)
    this.nextQuestion = this.nextQuestion.bind(this)
    this.prevQuestion = this.prevQuestion.bind(this)
    this.tryAgain = this.tryAgain.bind(this)
  }

  quiz1 = {
    name: "Capitals",
    description: "Guess the capital of country",
    questions: [
      {
        questionId: 1,
        questionText: "What is capital of Spain?",
        answers: ["Madrid", "Barcelona", "Kyiv", "Lviv"],
        correctAnswer: "Madrid            "
      },
      {
        questionId: 2,
        questionText: "What is capital of Ukraine?",
        answers: ["Lviv", "Kharkiv", "Kyiv", "Odesa"],
        correctAnswer: "Kyiv"
      },
      {
        questionId: 3,
        questionText: "What is capital of France?",
        answers: ["Lyon", "Marseille", "Nice", "Paris"],
        correctAnswer: "Paris"
      },
      {
        questionId: 4,
        questionText: "What is capital of Japan?",
        answers: ["Osaka", "Tokyo", "Kyoto", "Sapporo"],
        correctAnswer: "Tokyo"
      },
      {
        questionId: 5,
        questionText: "What is capital of Germany?",
        answers: ["Munich", "Hamburg", "Berlin", "Frankfurt"],
        correctAnswer: "Berlin"
      },
      {
        questionId: 6,
        questionText: "What is capital of Italy?",
        answers: ["Milan", "Venice", "Rome", "Naples"],
        correctAnswer: "Rome"
      },
      {
        questionId: 7,
        questionText: "What is capital of Canada?",
        answers: ["Toronto", "Vancouver", "Montreal", "Ottawa"],
        correctAnswer: "Ottawa"
      },
      {
        questionId: 8,
        questionText: "What is capital of Australia?",
        answers: ["Sydney", "Melbourne", "Canberra", "Perth"],
        correctAnswer: "Canberra"
      },
      {
        questionId: 9,
        questionText: "What is capital of Brazil?",
        answers: ["Rio de Janeiro", "Brasilia", "Sao Paulo", "Salvador"],
        correctAnswer: "Brasilia"
      },
      {
        questionId: 10,
        questionText: "What is capital of Poland?",
        answers: ["Krakow", "Gdansk", "Wroclaw", "Warsaw"],
        correctAnswer: "Warsaw"
      }
    ]
  }

  startQuiz() {
    this.setState({ isQuizStarted: true })
  }

  stopQuiz(answers) {
    this.setState({ isQuizStarted: false, questionNumber: 0, answers, showResults: true })
  }

  nextQuestion() {
    this.setState(prev => ({ questionNumber: prev.questionNumber + 1 }))
  }

  prevQuestion() {
    this.setState(prev => ({ questionNumber: prev.questionNumber - 1 }))
  }

  tryAgain() {
    this.setState(prev => ({ showResults: false, answers: [] }))
  }

  render() {
    return (
      <>
        <Header />
        <main>
          {!this.state.showResults ? (this.state.isQuizStarted ? (

            <TestQuestion
              questionId={this.quiz1.questions[this.state.questionNumber].questionId}
              questionText={this.quiz1.questions[this.state.questionNumber].questionText}
              answers={this.quiz1.questions[this.state.questionNumber].answers}
              next={this.nextQuestion}
              prev={this.prevQuestion}
              questionsCount={this.quiz1.questions.length}
              stopQuiz={this.stopQuiz}
            />
          ) : (
            <StartQuiz
              name={this.quiz1.name}
              description={this.quiz1.description}
              startQuiz={this.startQuiz}
            />
          )) : <QuizResults
            quiz={this.quiz1}
            results={this.state.answers}
            tryAgain={this.tryAgain}
          />
          }
        </main>
        <Footer />
      </>
    )
  }
}
