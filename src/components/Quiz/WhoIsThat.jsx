import Artwork from '../Pokecard/Artwork';
import CryButton from '../Pokecard/CryButton';
import Type from '../PokemonType';
import QuizCard from './Card';
import useQuizGame from '../../hooks/useQuizGame';
import { createRound, formatScore } from '../../classes/quiz';
import { typeClass } from '../../classes/species';

const UNKNOWN = 'Unbekanntes Pokémon';

// "Wer ist das?": guess the pokemon behind the silhouette, the cry is a hint
export default function WhoIsThat({ mode, pool, close }) {
    const game = useQuizGame(mode, pool, createRound);
    const { answered, correct, number, record } = game;
    const { answer } = game.round;

    const strip = !answered ? (number === 1 && record ? `Dein Rekord: ${formatScore(record)}` : 'Tipp: Hör dir den Ruf an!')
        : (correct ? 'Richtig! ' : 'Leider nein. ') + `Das ist ${answer.name}.`;

    return (
        // the type colors would give the answer away: they fade in with it
        <QuizCard mode={mode} game={game} close={close} className="quiz-who" heading={answered ? answer.name : 'Wer ist das?'}
            background={answered && typeClass(answer)} strip={strip} card={answer}>
            <Artwork key={answer.id} id={answer.id} slug={answer.slug} name={answered ? answer.name : UNKNOWN} />
            {answered && <div className="types">{answer.types.map(type => <Type key={type} type={type} />)}</div>}
            <div className="actions">
                <CryButton id={answer.id} label={answered ? `${answer.name} rufen lassen` : 'Ruf anhören'} />
            </div>
        </QuizCard>
    );
}
