import { useEffect } from 'react';
import QuizSheet from './Sheet';
import TypeIcon from '../TypeIcon';
import { QUIZ_MODES, formatScore, readRecord } from '../../classes/quiz';

// The choice of quizzes, each with the record reached in it
export default function QuizMenu({ open, close }) {
    // the number keys pick a quiz, as they pick an option in a round
    useEffect(() => {
        const onKeyDown = (event) => {
            const mode = QUIZ_MODES[Number(event.key) - 1];
            if (!mode || event.altKey || event.ctrlKey || event.metaKey) return;

            event.preventDefault();
            open(mode.id);
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [open]);

    return (
        <QuizSheet label="Quiz" title="Quiz" className="quiz-menu" close={close}>
            <p className="card-strip">Welches Quiz möchtest du spielen?</p>
            <ul className="quiz-modes">
                {QUIZ_MODES.map(({ id, title, description, glyph, icon }) => {
                    const record = readRecord(id);

                    return (
                        <li key={id}>
                            <button type="button" className={'quiz-mode ' + id} onClick={() => open(id)}>
                                <span className="glyph" aria-hidden="true">{icon ? <TypeIcon type={icon} /> : glyph}</span>
                                <span className="title">{title}</span>
                                <span className="description">{description}</span>
                                <span className="record">{record ? `Rekord: ${formatScore(record)}` : 'Noch nicht gespielt'}</span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </QuizSheet>
    );
}
