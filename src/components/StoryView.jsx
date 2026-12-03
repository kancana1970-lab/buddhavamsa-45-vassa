import { useState, useEffect } from 'react';
import vassaData from '../data/vassaData.json';

const StoryView = ({ 
  currentVassa, 
  setCurrentView, 
  unlockedVassaIds, 
  setUnlockedVassaIds, 
  completedVassaIds, 
  setCompletedVassaIds 
}) => {
  const vassa = vassaData.find(v => v.vassa_number === currentVassa);
  if (!vassa) return null;

  const [sceneIndex, setSceneIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(false);

  // Get story scenes for current Vassa
  const scenes = vassa.story_scenes || [];

  // Handle next scene
  const handleNext = () => {
    if (sceneIndex < scenes.length - 1) {
      setSceneIndex(sceneIndex + 1);
    } else {
      // End of stories, show quiz
      setShowQuiz(true);
    }
  };

  // Handle choice selection
  const handleChoice = (choiceIndex) => {
    const choice = scenes[sceneIndex].choices?.[choiceIndex];
    if (!choice) return;
    
    // Immediate Burmese feedback
    const isCorrect = choiceIndex === 0; // Simplified: first choice is "correct"
    setQuizAnswered(true);
    
    setTimeout(() => {
      setSceneIndex(sceneIndex + 1);
      setQuizAnswered(false);
    }, 1500);
  };

  // Handle quiz answer
  const handleQuizAnswer = (selectedIndex) => {
    const quiz = vassa.quiz;
    const isCorrect = selectedIndex === quiz.answer_index;
    setQuizScore(isCorrect ? 1 : 0);
    
    if (isCorrect) {
      // Unlock badge and next Vassa
      setUnlockedVassaIds(prev => {
        const newIds = [...prev, currentVassa];
        // Mark next Vassa as unlocked if not already
        const nextVassa = currentVassa < totalVassas ? currentVassa + 1 : null;
        if (nextVassa) newIds.push(nextVassa);
        return newIds;
      });
      setCompletedVassaIds(prev => [...prev, currentVassa]);
    }
    
    setShowQuiz(false);
    setCurrentView('map');
  };

  if (showQuiz) {
    const quiz = vassa.quiz;
    return (
      <section className="py-6 sm:py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-maroon text-parchment p-6 rounded-lg border border-gold/20">
            <h2 className="text-xl font-bold mb-4">
              {vassa.title} - Quiz
            </h2>
            <p className="text-lg mb-6">{quiz.question}</p>
            <div className="space-y-3">
              {quiz.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuizAnswer(idx)}
                  className={`w-full py-3 px-4 rounded bg-parchment border border-gold/20 text-marron font-medium hover:bg-gold/10 transition-colors ${
                    quizAnswered && idx === quiz.answer_index ? 'bg-gold/20' : ''
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t">
              {quizAnswered ? (
                <p className={quizScore === 1 ? 'text-green-600' : 'text-red-600'}>
                  {quizScore === 1 ? 'Correct! Badge unlocked!' : 'Incorrect. Try again.'}
                </p>
              ) : null}
              <button
                onClick={() => setCurrentView('map')}
                className="mt-4 py-2 bg-gold text-maroon font-medium rounded hover:bg-gold/90 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Story narrative display
  const currentScene = scenes[sceneIndex];
  
  if (!currentScene) {
    return (
      <section className="py-6 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold maroon mb-4">
            {vassa.title}
          </h2>
          <p className="text-lg maroon">
            { 'Story complete. All scenes reviewed.' }
          </p>
          <button
            onClick={() => setCurrentView('map')}
            className="py-2 px-6 bg-gold text-maroon font-medium rounded hover:bg-gold/90 transition-colors"
          >
            Return to Map
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-6 sm:py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header with Nav */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold maroon">
              {vassa.title}
            </h2>
            <p className="text-marron text-sm">
              {vassa.location_mm} - {vassa.kingdom_mm}
            </p>
          </div>
          <button
            onClick={() => setCurrentView('map')}
            className="py-2 px-4 bg-gold text-maroon font-medium rounded hover:bg-gold/90 transition-colors"
          >
            { 'Back to Map' }
          </button>
        </div>

        {/* Narrative Text */}
        <div className="prose prose-inmaxw prose__d3z3gs paragraph">
          <p dangerouslySetInnerHTML={{ __html: currentScene.narrative }} />
        </div>

        {/* Choice Prompt */}
        {currentScene.choice_prompt && !showQuiz && !quizAnswered && (
          <div className="mt-6 p-4 bg-gold/5 maroon/5 rounded border border-gold/20 mb-4">
            <p className="text-marron font-medium">{currentScene.choice_prompt}</p>
            <div className="flex gap-2 mt-3 flex-wrap">
              {currentScene.choices?.map((choice, i) => (
                <button
                  key={i}
                  onClick={() => handleChoice(i)}
                  className={`py-2 px-4 rounded bg-parchment text-marron font-medium hover:bg-gold/20 transition-colors`}
                >
                  {choice}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Nav Buttons */}
        <div className="mt-8 flex gap-3 justify-center sm:justify-end">
          {sceneIndex > 0 && (
            <button
              onClick={() => setSceneIndex(sceneIndex - 1)}
              className="py-2 px-4 bg-parchment text-marron font-medium rounded border border-gold/20 hover:bg-gold/5 transition-colors"
            >
              { 'တต่ုယ်' }
            </button>
          )}
          <button
            onClick={handleNext}
            className={`py-2 px-6 ${
              sceneIndex === scenes.length - 1 ? 'bg-gold text-maroon font-medium' : 'text-marron bg-parchment border border-gold/20 font-medium'
            } rounded hover:bg-gold/5 transition-colors ${showQuiz ? 'hidden' : ''}`}
          >
            { showQuiz ? 'Done' : sceneIndex >= scenes.length - 1 ? 'Submit Quiz' : 'နောက်တစ်ဆင့်' }
          </button>
        </div>
      </div>
    </section>
  );
};

export default StoryView;
