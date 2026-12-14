import QuizIcon from '../../svg/quiz.svg?react';

// Floating entry to the quiz, above the list
export default function QuizStartButton({ onClick, inert }) {
    return (
        <button type="button" className="quiz-start" onClick={onClick} inert={inert}>
            <QuizIcon />
            Quiz
        </button>
    );
}
