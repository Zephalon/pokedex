import { useEffect, useRef } from 'react';
import CardFrame from '../Pokecard/Frame';
import QuizNavigation from './Navigation';
import QuizProgress from './Progress';
import QuizResult from './Result';
import { QUESTION_COUNT, getQuizMode } from '../../classes/quiz';

// The card all quizzes are played on, and their result at the end of a run
export default function QuizCard(props) {
    return props.game.finished ? <QuizResult mode={props.mode} game={props.game} close={props.close} /> : <QuizRound {...props} />;
}

// A round: question and progress, a picture window, the strip and the options.
// game: the state of useQuizGame; card: the pokemon "Karte ansehen" leads to
// background: class of the colored face, the neutral one shows without it
// optionValue(option): what the answer adds to an option; optionProps(option): more props for its button
// optionIcon(option): an icon in front of its name
function QuizRound({ mode, game, close, className = '', heading, background, strip, card, optionValue, optionProps, optionIcon, children }) {
    const { round, choice, answered, results, number, last, choose, next } = game;
    const { title } = getQuizMode(mode);
    const options = useRef(null);
    const next_button = useRef(null);
    const played = useRef(false);

    // keep the keyboard going: on to "Weiter" after an answer, back to the options in a new round
    useEffect(() => {
        if (answered) {
            played.current = true;
            next_button.current.focus();
        } else if (played.current) options.current.querySelector('button').focus();
    }, [answered]);

    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            // the number keys pick an option
            const option = round.options[Number(event.key) - 1];

            if (event.key === 'Escape') close();
            else if (option) choose(option.id);
            else if (event.key === 'ArrowRight' && answered) next();
            else return;

            event.preventDefault();
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    });

    const optionClass = (id) => !answered ? '' : id === round.answer.id ? 'correct' : id === choice ? 'wrong' : 'rest';

    const below = <QuizNavigation card={card} close={close} next={next} label={last ? 'Auswertung' : 'Weiter'} disabled={!answered} next_ref={next_button} />;

    return (
        <CardFrame label={`Quiz: ${title}`} className={`quiz ${className} ${answered ? 'revealed' : 'guessing'}`} below={below} close={close}>
            <div className="underlayer inactive quiz-unknown"></div>
            {/* remounted per round: the new colors fade in */}
            {background && <div key={round.shown[0].id} className={'underlayer active ' + background}></div>}

            <header className="card-head">
                <h2 className="card-name">{heading}</h2>
                <div className="card-hp" aria-label={`Frage ${number} von ${QUESTION_COUNT}`}><span>Frage</span>{number}/{QUESTION_COUNT}</div>
            </header>
            <QuizProgress results={results} current={number} />

            <div className="card-art">
                {children}
                {answered && <div className="shiny shiny-animated"></div>}
            </div>

            <p className="card-strip" role="status">{strip}</p>

            <div className="quiz-options" ref={options} role="group" aria-label={title}>
                {round.options.map(option => (
                    <button key={option.id} type="button" className={optionClass(option.id)} aria-disabled={answered}
                        onClick={() => choose(option.id)} {...optionProps?.(option)}>
                        <span className="name">{optionIcon?.(option)}{option.name}</span>
                        {answered && optionValue && <span className="value">{optionValue(option)}</span>}
                    </button>
                ))}
            </div>
        </CardFrame>
    );
}
