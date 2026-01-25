import { useState, useEffect, useContext } from "react";
import { Routes, Route } from "react-router-dom";
import { UserContext } from "./components/UserContext";
import Header from "./components/Header";
import UserForm from "./components/UserForm";
import Question from "./components/Question";
import Results from "./components/Results";

function App() {
  const { name: userName } = useContext(UserContext); // <-- USA IL CONTEXT per il nome
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [element, setElement] = useState("");
  const [artwork, setArtwork] = useState(null);
  const [shuffledOptions, setShuffledOptions] = useState([]);

  const questions = [
    { question: "Where do you feel most at home?", options: ["By the sea 🌊", "In the sky or on a mountain ⚡", "In dark, quiet places 🔥"] },
    { question: "What is your strongest trait?", options: ["Adaptability", "Leadership", "Resilience"] },
    { question: "How do you face danger?", options: ["I stay calm and go with the flow", "I take charge immediately", "I endure and strike when necessary"] },
    { question: "What's your ideal environment?", options: ["Ocean or lake 🌊", "Sky, mountaintop, or palace ⚡", "Cave or underground 🔥"] },
    { question: "Which activity do you prefer?", options: ["Swimming or sailing", "Ruling or leading a group", "Strategizing in solitude"] },
    { question: "How do you react to conflict?", options: ["Go with the flow and adapt", "Confront directly and assert", "Wait and strike when necessary"] },
    { question: "Which element calls to you?", options: ["Water 🌊", "Thunder or lightning ⚡", "Fire or shadows 🔥"] },
    { question: "Pick a favorite time of day:", options: ["Early morning by the ocean", "Midday with the sun at its peak", "Night or dusk"] },
    { question: "Your friends would describe you as:", options: ["Easy-going and adaptable", "Bold and inspiring", "Mysterious and determined"] },
    { question: "What motivates you most?", options: ["Freedom and exploration", "Power and leadership", "Loyalty and justice in shadows"] },
  ];

  const keywords = { Poseidon: "poseidon", Zeus: "zeus", Hades: "hades" };

  const elements = {
    "By the sea 🌊": "Poseidon", "In the sky or on a mountain ⚡": "Zeus", "In dark, quiet places 🔥": "Hades",
    "Adaptability": "Poseidon", "Leadership": "Zeus", "Resilience": "Hades",
    "I stay calm and go with the flow": "Poseidon", "I take charge immediately": "Zeus", "I endure and strike when necessary": "Hades",
    "Ocean or lake 🌊": "Poseidon", "Sky, mountaintop, or palace ⚡": "Zeus", "Cave or underground 🔥": "Hades",
    "Swimming or sailing": "Poseidon", "Ruling or leading a group": "Zeus", "Strategizing in solitude": "Hades",
    "Go with the flow and adapt": "Poseidon", "Confront directly and assert": "Zeus", "Wait and strike when necessary": "Hades",
    "Water 🌊": "Poseidon", "Thunder or lightning ⚡": "Zeus", "Fire or shadows 🔥": "Hades",
    "Early morning by the ocean": "Poseidon", "Midday with the sun at its peak": "Zeus", "Night or dusk": "Hades",
    "Easy-going and adaptable": "Poseidon", "Bold and inspiring": "Zeus", "Mysterious and determined": "Hades",
    "Freedom and exploration": "Poseidon", "Power and leadership": "Zeus", "Loyalty and justice in shadows": "Hades",
  };

  // Shuffle an array
  function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Shuffle options whenever the question changes
  useEffect(() => {
    if (currentQuestionIndex < questions.length) {
      setShuffledOptions(shuffleArray(questions[currentQuestionIndex].options));
    }
  }, [currentQuestionIndex]);

  // Handle when a user selects an answer
  function handleAnswer(answer) {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestionIndex + 1 === questions.length) {
      // Last question answered → calculate element
      const finalElement = determineElement(newAnswers);
      setElement(finalElement);
    }

    setCurrentQuestionIndex(currentQuestionIndex + 1);
  }

  // Handle when user submits their name (reset quiz)
  function handleUserFormSubmit() {  // <-- NON SERVE PIÙ IL PARAMETRO
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setElement("");
    setArtwork(null);
  }

  // Handle restart quiz
  function handleRestart() {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setElement("");
    setArtwork(null);
  }

  // Determine final god/element based on answers
  function determineElement(answers) {
    const counts = {};
    answers.forEach((answer) => {
      const el = elements[answer];
      counts[el] = (counts[el] || 0) + 1;
    });
    return Object.keys(counts).reduce((a, b) => (counts[a] > counts[b] ? a : b));
  }

  // Fetch artwork from Met Museum API
  async function fetchArtwork(keyword) {
    try {
      const response = await fetch(
        `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${keyword}`
      );
      const data = await response.json();
      
      if (data.objectIDs && data.objectIDs.length > 0) {
        const objectID = data.objectIDs[0];
        const objectResponse = await fetch(
          `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`
        );
        const objectData = await objectResponse.json();
        setArtwork(objectData);
      }
    } catch (error) {
      console.error("Error fetching artwork:", error);
      setArtwork(null);
    }
  }

  // Fetch artwork when quiz is completed
  useEffect(() => {
    if (currentQuestionIndex === questions.length && element) {
      fetchArtwork(keywords[element]);
    }
  }, [element]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<UserForm onSubmit={handleUserFormSubmit} />} />
        <Route
          path="/quiz"
          element={
            currentQuestionIndex < questions.length ? (
              <Question
                question={questions[currentQuestionIndex].question}
                options={shuffledOptions}
                onAnswer={handleAnswer}
              />
            ) : (
              <Results
                element={element}
                artwork={artwork}
                onRestart={handleRestart}
              />
            )
          }
        />
      </Routes>
    </>
  );
}

export default App;