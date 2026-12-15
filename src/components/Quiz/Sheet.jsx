import CardFrame from '../Pokecard/Frame';
import CloseNavigation from '../Pokecard/CloseNavigation';
import useEscape from '../../hooks/useEscape';

// A quiz card without a round on it: the menu, the result of a run, or a notice while a quiz is not ready
export default function QuizSheet({ label, title, className = '', children, close, below = <CloseNavigation label="Quiz beenden" close={close} /> }) {
    useEscape(close);

    return (
        <CardFrame label={label} className={'quiz ' + className} below={below} close={close}>
            <div className="underlayer inactive quiz-unknown"></div>
            <header className="card-head">
                <h2 className="card-name">{title}</h2>
            </header>
            {children}
        </CardFrame>
    );
}
