import { QUESTION_COUNT } from '../../classes/quiz';

// One step per question of a run: answered right or wrong, the current one, the ones to come
export default function QuizProgress({ results, current }) {
    const stepClass = (index) => index < results.length ? (results[index] ? 'correct' : 'wrong') : index === current - 1 ? 'current' : '';

    return (
        <ol className="quiz-progress" aria-hidden="true">
            {Array.from({ length: QUESTION_COUNT }, (_, index) => <li key={index} className={stepClass(index)}></li>)}
        </ol>
    );
}
