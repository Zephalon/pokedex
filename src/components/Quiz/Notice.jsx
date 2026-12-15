import QuizSheet from './Sheet';
import { panelState } from '../Pokecard/Panels/Loading';
import { getQuizMode } from '../../classes/quiz';

// Shown while the data of a quiz is loading (undefined) or if it could not be loaded (null)
export default function QuizNotice({ mode, data, close }) {
    const { title } = getQuizMode(mode);

    return (
        <QuizSheet label={`Quiz: ${title}`} title={title} className="quiz-notice" close={close}>
            <div className="card-art">{panelState(data)}</div>
        </QuizSheet>
    );
}
