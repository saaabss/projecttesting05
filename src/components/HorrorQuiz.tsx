import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Skull, Award, RotateCcw } from "lucide-react";

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface HorrorQuizProps {
  questions?: QuizQuestion[];
}

const defaultQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "You hear a strange noise in the basement. What should you do?",
    options: [
      "Go investigate alone with just your phone flashlight",
      "Ignore it completely and go to sleep",
      "Call for help and leave the house immediately",
      "Gather everyone in the house and investigate together",
    ],
    correctAnswer: 2,
    explanation:
      "Never investigate strange noises alone. Call for help and leave the premises until you can verify it's safe.",
  },
  {
    id: 2,
    question:
      "Your car breaks down on a deserted road at night. What's your best move?",
    options: [
      "Accept help from the first stranger who stops",
      "Start walking to find help",
      "Stay in your locked car and call for roadside assistance",
      "Try to fix the car yourself in the dark",
    ],
    correctAnswer: 2,
    explanation:
      "Staying in your locked car and calling for professional help is the safest option. Don't trust strangers or wander off alone.",
  },
  {
    id: 3,
    question: "You're being chased by a killer. Where should you hide?",
    options: [
      "In a closet",
      "Under a bed",
      "Don't hide - keep moving and find an exit",
      "In the attic",
    ],
    correctAnswer: 2,
    explanation:
      "Hiding in predictable places like closets or under beds is dangerous. Keep moving toward exits and escape routes.",
  },
  {
    id: 4,
    question:
      "Your friends suggest using a Ouija board in an abandoned house. You should:",
    options: [
      "Join in - it's just a game",
      "Film it for social media",
      "Refuse and suggest leaving the location",
      "Let them do it while you watch",
    ],
    correctAnswer: 2,
    explanation:
      "Never mess with occult objects or rituals, even as a joke. These activities often trigger supernatural events in horror scenarios.",
  },
  {
    id: 5,
    question:
      "You find a creepy doll that seems to change positions when you're not looking. What should you do?",
    options: [
      "Keep it as a conversation piece",
      "Give it to a child as a gift",
      "Destroy it immediately",
      "Remove it from your home and dispose of it properly",
    ],
    correctAnswer: 3,
    explanation:
      "Suspicious objects with unexplained movements should be removed from your home immediately. Don't destroy it as this might make things worse.",
  },
];

const HorrorQuiz = ({ questions = defaultQuestions }: HorrorQuizProps) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = (currentQuestionIndex / questions.length) * 100;

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleCheckAnswer = () => {
    setShowExplanation(true);
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizCompleted(false);
    setShowExplanation(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80)
      return "Congratulations! You'd likely survive a horror movie!";
    if (percentage >= 60) return "Not bad! You might make it to the sequel.";
    if (percentage >= 40)
      return "You'd better brush up on your survival skills...";
    return "Oh no! You wouldn't make it past the opening scene!";
  };

  return (
    <div className="w-full min-h-[650px] bg-black text-white p-6 flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-4xl"
      >
        <Card className="bg-zinc-900 border-red-900 text-white shadow-lg shadow-red-900/20">
          <CardHeader className="border-b border-red-900/30">
            <CardTitle className="text-2xl md:text-3xl text-red-600 flex items-center gap-2">
              <Skull className="h-6 w-6" />
              Horror Movie IQ Quiz
            </CardTitle>
            <CardDescription className="text-zinc-400">
              Test your survival knowledge with these deadly scenarios
            </CardDescription>
            <Progress value={progress} className="h-2 bg-zinc-800" />
          </CardHeader>

          {!quizCompleted ? (
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="text-xl font-medium">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </div>

                <div className="text-xl md:text-2xl mb-6">
                  {currentQuestion.question}
                </div>

                <RadioGroup
                  value={selectedAnswer?.toString()}
                  onValueChange={(value) => handleAnswerSelect(parseInt(value))}
                  className="space-y-3"
                >
                  {currentQuestion.options.map((option, index) => (
                    <div
                      key={index}
                      className={`flex items-center space-x-2 p-3 rounded-md border ${
                        selectedAnswer === index
                          ? showExplanation
                            ? index === currentQuestion.correctAnswer
                              ? "border-green-500 bg-green-900/20"
                              : "border-red-500 bg-red-900/20"
                            : "border-red-600 bg-red-900/10"
                          : "border-zinc-800"
                      }`}
                    >
                      <RadioGroupItem
                        value={index.toString()}
                        id={`option-${index}`}
                        className="text-red-600"
                      />
                      <Label
                        htmlFor={`option-${index}`}
                        className="flex-1 cursor-pointer"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-zinc-800/50 border border-red-900/30 rounded-md mt-4"
                  >
                    <p className="font-medium text-red-500">Explanation:</p>
                    <p className="text-zinc-300">
                      {currentQuestion.explanation}
                    </p>
                  </motion.div>
                )}
              </div>
            </CardContent>
          ) : (
            <CardContent className="pt-6 text-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex flex-col items-center gap-4"
              >
                <Award className="h-16 w-16 text-red-500" />
                <h2 className="text-2xl font-bold">Quiz Completed!</h2>
                <p className="text-xl">
                  Your score: {score} out of {questions.length}
                </p>
                <div className="text-lg text-zinc-300 mt-2">
                  {getScoreMessage()}
                </div>
              </motion.div>
            </CardContent>
          )}

          <CardFooter className="border-t border-red-900/30 flex justify-between">
            {!quizCompleted ? (
              <div className="flex gap-3 w-full justify-end">
                {!showExplanation && selectedAnswer !== null && (
                  <Button
                    variant="outline"
                    onClick={handleCheckAnswer}
                    className="border-red-700 text-red-500 hover:bg-red-900/20"
                  >
                    Check Answer
                  </Button>
                )}
                <Button
                  onClick={handleNextQuestion}
                  disabled={selectedAnswer === null}
                  className="bg-red-700 hover:bg-red-800 text-white"
                >
                  {currentQuestionIndex === questions.length - 1
                    ? "Finish Quiz"
                    : "Next Question"}
                </Button>
              </div>
            ) : (
              <Button
                onClick={resetQuiz}
                className="bg-red-700 hover:bg-red-800 text-white w-full flex items-center gap-2"
              >
                <RotateCcw className="h-4 w-4" />
                Try Again
              </Button>
            )}
          </CardFooter>
        </Card>
      </motion.div>

      <AlertDialog open={quizCompleted}>
        <AlertDialogContent className="bg-zinc-900 border-red-900 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-red-600 text-xl">
              Quiz Results
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400">
              You've completed the Horror Movie IQ Quiz!
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            <div className="text-center">
              <p className="text-2xl font-bold mb-2">
                {score} out of {questions.length} correct
              </p>
              <p className="text-lg text-zinc-300">{getScoreMessage()}</p>
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction
              onClick={() => setQuizCompleted(false)}
              className="bg-red-700 hover:bg-red-800 text-white w-full"
            >
              View Results
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default HorrorQuiz;
