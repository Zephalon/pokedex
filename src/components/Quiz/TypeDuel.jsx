import Artwork from '../Pokecard/Artwork';
import Type from '../PokemonType';
import QuizCard from './Card';
import useQuizGame from '../../hooks/useQuizGame';
import { formatMultiplier } from '../../classes/getMultipliers';
import { typeClass } from '../../classes/species';
import { createTypeRound } from '../../classes/typeDuel';

// "Typen-Duell": which attack is very effective against this pokemon, or which one has no effect?
export default function TypeDuel({ mode, pool, close }) {
    const game = useQuizGame(mode, pool, createTypeRound);
    const { answered, correct } = game;
    const { answer, question, shown: [subject] } = game.round;

    const strip = !answered ? question.ask
        : `${correct ? 'Richtig!' : 'Leider nein.'} ${answer.name} ${question.verdict} (${formatMultiplier(answer.multiplier)}).`;

    return (
        <QuizCard mode={mode} game={game} close={close} className={'quiz-types question-' + question.id} heading={subject.name} background={typeClass(subject)}
            strip={strip} card={subject} optionProps={option => ({ style: { '--option-color': `var(--type-${option.id})` } })}
            // the answer explains itself: how hard every attack would have hit
            optionValue={option => formatMultiplier(option.multiplier)}>
            <Artwork key={subject.id} id={subject.id} slug={subject.slug} name={subject.name} />
            <div className="types">{subject.types.map(type => <Type key={type} type={type} />)}</div>
        </QuizCard>
    );
}
