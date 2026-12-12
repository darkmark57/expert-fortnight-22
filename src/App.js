import React, { Component } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import TestQuestion from './components/TestQuestion'
import StartQuiz from './components/StartQuiz'
import QuizResults from './components/QuizResults'
import StartPage from './components/StartPage'

export default class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isQuizStarted: false,
      questionNumber: 0,
      answers: [],
      showResults: false,
      choseQuiz: null
    }
    this.startQuiz = this.startQuiz.bind(this)
    this.stopQuiz = this.stopQuiz.bind(this)
    this.nextQuestion = this.nextQuestion.bind(this)
    this.prevQuestion = this.prevQuestion.bind(this)
    this.tryAgain = this.tryAgain.bind(this)
    this.setQuiz = this.setQuiz.bind(this)
  }

quizzes = [
  {
    name: "Algorithms & Data Structures",
    description: "Complexity, trees, graphs, and classic algorithms",
    questions: [
      {
        questionId: 1,
        questionText: "What is the worst-case time complexity of QuickSort?",
        answers: ["O(n log n)", "O(n)", "O(n^2)", "O(log n)"],
        correctAnswer: "O(n^2)"
      },
      {
        questionId: 2,
        questionText: "Which data structure operates in FIFO order?",
        answers: ["Stack", "Queue", "Trie", "Red-Black Tree"],
        correctAnswer: "Queue"
      },
      {
        questionId: 3,
        questionText: "Which traversal visits left subtree, then root, then right subtree in a binary tree?",
        answers: ["Preorder", "Postorder", "Level-order", "Inorder"],
        correctAnswer: "Inorder"
      },
      {
        questionId: 4,
        questionText: "Which algorithm finds shortest paths from a single source on a graph with non-negative edge weights?",
        answers: ["Dijkstra's algorithm", "Kruskal's algorithm", "Floyd-Warshall", "Tarjan's algorithm"],
        correctAnswer: "Dijkstra's algorithm"
      },
      {
        questionId: 5,
        questionText: "What property must a binary search tree satisfy for every node?",
        answers: ["Height is always balanced within 1", "Left children are smaller and right children are larger", "Every node has exactly two children", "Leaf nodes are all at the same depth"],
        correctAnswer: "Left children are smaller and right children are larger"
      }
    ]
  },
  {
    name: "Human Physiology & Genetics",
    description: "Cells, heredity, nervous system, and metabolism",
    questions: [
      {
        questionId: 1,
        questionText: "Which organelle synthesizes ATP through oxidative phosphorylation?",
        answers: ["Golgi apparatus", "Lysosome", "Mitochondrion", "Endoplasmic reticulum"],
        correctAnswer: "Mitochondrion"
      },
      {
        questionId: 2,
        questionText: "What type of RNA carries amino acids to the ribosome during translation?",
        answers: ["mRNA", "rRNA", "siRNA", "tRNA"],
        correctAnswer: "tRNA"
      },
      {
        questionId: 3,
        questionText: "Which neurotransmitter is primarily released at neuromuscular junctions in vertebrates?",
        answers: ["Dopamine", "Acetylcholine", "Serotonin", "GABA"],
        correctAnswer: "Acetylcholine"
      },
      {
        questionId: 4,
        questionText: "In DNA base pairing, cytosine pairs with which nucleotide?",
        answers: ["Adenine", "Thymine", "Guanine", "Uracil"],
        correctAnswer: "Guanine"
      },
      {
        questionId: 5,
        questionText: "Which part of the human brain coordinates voluntary movement balance and motor learning?",
        answers: ["Cerebellum", "Hypothalamus", "Medulla oblongata", "Hippocampus"],
        correctAnswer: "Cerebellum"
      }
    ]
  },
  {
    name: "Sound, Optics & Electromagnetism",
    description: "Waves, lenses, circuits, and physical phenomena",
    questions: [
      {
        questionId: 1,
        questionText: "What phenomenon causes white light to split into a spectrum through a prism?",
        answers: ["Diffraction", "Dispersion", "Polarization", "Compton scattering"],
        correctAnswer: "Dispersion"
      },
      {
        questionId: 2,
        questionText: "Which law states that induced electromotive force equals the negative rate of magnetic flux change?",
        answers: ["Ampere's law", "Coulomb's law", "Faraday's law", "Gauss's law"],
        correctAnswer: "Faraday's law"
      },
      {
        questionId: 3,
        questionText: "What happens to the frequency of a sound wave as the source moves toward a stationary observer?",
        answers: ["It decreases", "It stays constant", "It drops to zero", "It increases"],
        correctAnswer: "It increases"
      },
      {
        questionId: 4,
        questionText: "Which optical element always forms a virtual, upright, and reduced image of a real object?",
        answers: ["Convex lens", "Concave lens", "Concave mirror", "Fresnel zone plate"],
        correctAnswer: "Concave lens"
      },
      {
        questionId: 5,
        questionText: "In an AC circuit, what is the phase difference between current and voltage in an ideal inductor?",
        answers: ["0 degrees", "45 degrees", "Current lags voltage by 90 degrees", "Current leads voltage by 90 degrees"],
        correctAnswer: "Current lags voltage by 90 degrees"
      }
    ]
  },
  {
    name: "Cinema & Storytelling Craft",
    description: "Film editing, narrative structure, and camera language",
    questions: [
      {
        questionId: 1,
        questionText: "What is a 'MacGuffin' in storytelling?",
        answers: ["A plot device or object that drives characters' actions despite little intrinsic meaning", "A flashback told by an unreliable narrator", "A sudden twist in the final act", "A camera lens with a wide focal length"],
        correctAnswer: "A plot device or object that drives characters' actions despite little intrinsic meaning"
      },
      {
        questionId: 2,
        questionText: "What is the Kuleshov effect in film editing?",
        answers: ["Using slow motion to heighten tension", "Meaning emerging from juxtaposing two shots rather than from a single shot alone", "Matching action across a cut between two angles", "Shooting without artificial lighting"],
        correctAnswer: "Meaning emerging from juxtaposing two shots rather than from a single shot alone"
      },
      {
        questionId: 3,
        questionText: "Which camera movement pivots horizontally from a fixed base?",
        answers: ["Dolly", "Tilt", "Pan", "Crane"],
        correctAnswer: "Pan"
      },
      {
        questionId: 4,
        questionText: "What does diegetic sound mean in film?",
        answers: ["Background score added in post-production", "Sound whose source exists inside the story world", "Voiceover commentary from the director", "Silence used for dramatic emphasis"],
        correctAnswer: "Sound whose source exists inside the story world"
      },
      {
        questionId: 5,
        questionText: "Which lens focal length generally produces a narrower field of view and compresses depth?",
        answers: ["Wide-angle lens", "Fisheye lens", "Telephoto lens", "Pancake lens"],
        correctAnswer: "Telephoto lens"
      }
    ]
  },
  {
    name: "Board Games & Game Design",
    description: "Mechanics, probability, and rules systems",
    questions: [
      {
        questionId: 1,
        questionText: "In game design, what is a 'dominant strategy'?",
        answers: ["A strategy that always wins on turn one", "A strategy that yields a higher payoff than alternatives regardless of opponents' choices", "A rule that bans trading between players", "A random dice modifier"],
        correctAnswer: "A strategy that yields a higher payoff than alternatives regardless of opponents' choices"
      },
      {
        questionId: 2,
        questionText: "What does 'deck-building' mean as a tabletop mechanic?",
        answers: ["Players bring pre-constructed decks from outside the box", "Players start with a basic deck and buy or draft cards into it during play", "The board is built out of oversized cards", "Cards are used only as score trackers"],
        correctAnswer: "Players start with a basic deck and buy or draft cards into it during play"
      },
      {
        questionId: 3,
        questionText: "What is a 'runaway leader' problem in multiplayer games?",
        answers: ["A player skips their turn due to a penalty", "An early lead snowballs so strongly that trailing players cannot catch up", "The game timer runs out too early", "Pieces move off the edge of the board"],
        correctAnswer: "An early lead snowballs so strongly that trailing players cannot catch up"
      },
      {
        questionId: 4,
        questionText: "What is 'worker placement' in board games?",
        answers: ["Assigning limited tokens/meeples to action spaces to claim actions or block rivals", "Moving pawns along a linear track by rolling dice", "Placing tiles to complete roads and cities", "Drafting hands of cards in turn order"],
        correctAnswer: "Assigning limited tokens/meeples to action spaces to claim actions or block rivals"
      },
      {
        questionId: 5,
        questionText: "What is 'input randomness' compared to 'output randomness'?",
        answers: ["Input randomness is hidden information; output is open cards", "Input randomness happens before a choice so players adapt; output resolves the outcome after a choice", "Input randomness uses spinners; output uses dice", "There is no difference between them"],
        correctAnswer: "Input randomness happens before a choice so players adapt; output resolves the outcome after a choice"
      }
    ]
  }
];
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
    this.setState(prev => ({ showResults: false, answers: [], choseQuiz: null }))
  }

  setQuiz(index) {
    this.setState({ choseQuiz: index })
  }

  render() {
    return (
      <>
        <Header />
        <main>
          {this.state.choseQuiz == null && <StartPage quizzes={this.quizzes} setQuiz={this.setQuiz} />}
          {this.state.choseQuiz !== null && (!this.state.showResults ? (
            this.state.isQuizStarted ? (
              <TestQuestion
                questionId={this.quizzes[this.state.choseQuiz].questions[this.state.questionNumber].questionId}
                questionText={this.quizzes[this.state.choseQuiz].questions[this.state.questionNumber].questionText}
                answers={this.quizzes[this.state.choseQuiz].questions[this.state.questionNumber].answers}
                next={this.nextQuestion}
                prev={this.prevQuestion}
                questionsCount={this.quizzes[this.state.choseQuiz].questions.length}
                stopQuiz={this.stopQuiz}
              />
            ) : (
              <StartQuiz
                name={this.quizzes[this.state.choseQuiz].name}
                description={this.quizzes[this.state.choseQuiz].description}
                startQuiz={this.startQuiz}
              />
            )) : <QuizResults
            quiz={this.quizzes[this.state.choseQuiz]}
            results={this.state.answers}
            tryAgain={this.tryAgain}
          />
          )}
        </main>
        <Footer />
      </>
    )
  }
}
