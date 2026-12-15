import Artwork from '../Pokecard/Artwork';
import QuizCard from './Card';
import QuizNotice from './Notice';
import useJson from '../../hooks/useJson';
import useQuizGame from '../../hooks/useQuizGame';
import { createCompareRound, formatValue } from '../../classes/compare';
import { formatScore } from '../../classes/quiz';
import { species_list, typeClass } from '../../classes/species';

// "Wer hat mehr?": two pokemon, one question about their size, weight or strength
function CompareGame({ mode, table, pool, close }) {
    // a pool in which all values are the same has no answer: ask for all pokemon then
    const game = useQuizGame(mode, pool, (...args) => createCompareRound(table, ...args) ?? createCompareRound(table, species_list));
    const { answered, correct, number, record } = game;
    const { answer, criterion, shown } = game.round;

    const strip = !answered ? (number === 1 && record ? `Dein Rekord: ${formatScore(record)}` : 'Tipp: Schau dir beide genau an!')
        : `${correct ? 'Richtig!' : 'Leider nein.'} ${answer.name} ${criterion.verdict}.`;

    return (
        <QuizCard mode={mode} game={game} close={close} className="quiz-compare" heading={`Wer ${criterion.verdict}?`}
            background={answered && typeClass(answer)} strip={strip} card={answer}
            optionValue={option => formatValue(criterion, option.value)}>
            <div className="quiz-pair">
                {shown.map(species => (
                    <div key={species.id}><Artwork id={species.id} slug={species.slug} name={species.name} /></div>
                ))}
            </div>
        </QuizCard>
    );
}

export default function Compare(props) {
    // the values of all pokemon in one file, loaded when the quiz is played for the first time
    const table = useJson('/data/values.json');

    return table ? <CompareGame table={table} {...props} /> : <QuizNotice mode={props.mode} data={table} close={props.close} />;
}
