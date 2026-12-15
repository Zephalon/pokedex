import QuizMenu from './Quiz/Menu';
import WhoIsThat from './Quiz/WhoIsThat';
import TypeGuess from './Quiz/TypeGuess';
import Compare from './Quiz/Compare';
import TypeDuel from './Quiz/TypeDuel';
import { openOverlay } from '../classes/route';

// by the ids of QUIZ_MODES
const GAMES = {
    'wer-ist-das': WhoIsThat,
    'welcher-typ': TypeGuess,
    'wer-hat-mehr': Compare,
    'typen-duell': TypeDuel
};

const openMenu = () => openOverlay('quiz');
const openMode = (mode) => openOverlay('quiz/' + mode);

// The quiz overlay: the menu, or the quiz picked there. Closing a quiz leads back to the menu.
// pool: the pokemon to ask for (the filtered list)
export default function Quiz({ mode, pool, close }) {
    const Game = GAMES[mode];

    return Game ? <Game key={mode} mode={mode} pool={pool} close={openMenu} /> : <QuizMenu open={openMode} close={close} />;
}
