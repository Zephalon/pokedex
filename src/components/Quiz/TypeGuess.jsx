import Artwork from '../Pokecard/Artwork';
import Type from '../PokemonType';
import QuizCard from './Card';
import type_options from './typeOptions';
import useQuizGame from '../../hooks/useQuizGame';
import { formatScore } from '../../classes/quiz';
import { typeClass } from '../../classes/species';
import { createTypeGuessRound, typeNames } from '../../classes/typeGuess';

// "Welcher Typ?": which of four types does this pokemon have?
export default function TypeGuess({ mode, pool, close }) {
    const game = useQuizGame(mode, pool, createTypeGuessRound);
    const { answered, correct, number, record } = game;
    const { shown: [subject] } = game.round;

    const strip = !answered ? (number === 1 && record ? `Dein Rekord: ${formatScore(record)}` : 'Tipp: Achte auf Farbe und Aussehen!')
        : `${correct ? 'Richtig!' : 'Leider nein.'} ${subject.name} hat den Typ ${typeNames(subject.types)}.`;

    return (
        // the type colors would give the answer away: they fade in with it
        <QuizCard mode={mode} game={game} close={close} className="quiz-types" heading={subject.name}
            background={answered && typeClass(subject)} strip={strip} card={subject} {...type_options}>
            <Artwork id={subject.id} slug={subject.slug} name={subject.name} />
            {answered && <div className="types">{subject.types.map(type => <Type key={type} type={type} />)}</div>}
        </QuizCard>
    );
}
