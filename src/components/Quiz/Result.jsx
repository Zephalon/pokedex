import QuizSheet from './Sheet';
import QuizNavigation from './Navigation';
import QuizProgress from './Progress';
import { STAR_COUNT, formatScore, getQuizMode, rateScore } from '../../classes/quiz';

// The end of a run: how many answers were right, stars, and the way to play again
export default function QuizResult({ mode, game, close }) {
    const { title } = getQuizMode(mode);
    const { results, score, record, new_record, restart } = game;
    const { stars, text } = rateScore(score);

    return (
        <QuizSheet label={`Quiz: ${title}`} title={title} className="quiz-result" close={close}
            below={<QuizNavigation close={close} next={restart} label="Nochmal spielen" />}>
            <div className="card-art">
                <div className="stars" role="img" aria-label={`${stars} von ${STAR_COUNT} Sternen`}>
                    {Array.from({ length: STAR_COUNT }, (_, index) => <span key={index} className={index < stars ? 'earned' : ''}>★</span>)}
                </div>
                <p className="score"><strong>{score}</strong> von {results.length} richtig</p>
                <p className="verdict">{text}</p>
                <QuizProgress results={results} />
            </div>
            <p className="card-strip" role="status">{new_record ? 'Neuer Rekord!' : `Dein Rekord: ${formatScore(record)}`}</p>
        </QuizSheet>
    );
}
