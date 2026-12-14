import { useEffect, useRef, useState } from 'react';
import CardFrame from './Pokecard/Frame';
import Artwork from './Pokecard/Artwork';
import CryButton from './Pokecard/CryButton';
import Type from './PokemonType';
import { preloadArtwork, spriteUrl } from '../classes/assets';
import { createRound, readRecord, rememberAnswer, writeRecord } from '../classes/quiz';
import { openPokemon } from '../classes/route';
import { typeClass } from '../classes/species';

const UNKNOWN = 'Unbekanntes Pokémon';

// "Wer ist das?": guess the pokemon behind the silhouette, the cry is a hint.
// pool: the pokemon to ask for (the filtered list)
export default function Quiz({ pool, close }) {
    // the upcoming round is drawn in advance, so its artwork is loaded when it starts
    const [rounds, setRounds] = useState(() => [createRound(pool), createRound(pool)]);
    const [choice, setChoice] = useState(null);
    const [score, setScore] = useState(() => ({ streak: 0, record: readRecord() }));
    const recent = useRef([]);
    const options = useRef(null);
    const next_button = useRef(null);

    const [{ answer, options: choices }, upcoming] = rounds;
    const answered = choice !== null;
    const correct = choice === answer.id;

    useEffect(() => {
        preloadArtwork(upcoming.answer.id);
    }, [upcoming]);

    // keep the keyboard going: on to "Weiter" after an answer, back to the names in a new round
    useEffect(() => {
        if (answered) next_button.current.focus();
        else if (recent.current.length) options.current.querySelector('button').focus();
    }, [answered]);

    const choose = (id) => {
        if (answered) return;

        const streak = id === answer.id ? score.streak + 1 : 0;
        const record = Math.max(score.record, streak);
        if (record > score.record) writeRecord(record);

        recent.current = rememberAnswer(recent.current, answer.id, pool.length);
        setChoice(id);
        setScore({ streak, record });
    };

    const next = () => {
        setChoice(null);
        setRounds([upcoming, createRound(pool, [...recent.current, upcoming.answer.id])]);
    };

    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            // 1 to 4 pick a name
            const option = choices[Number(event.key) - 1];

            if (event.key === 'Escape') close();
            else if (option) choose(option.id);
            else if (event.key === 'ArrowRight' && answered) next();
            else return;

            event.preventDefault();
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    });

    const optionClass = (id) => !answered ? '' : id === answer.id ? 'correct' : id === choice ? 'wrong' : 'rest';
    const strip = !answered ? (score.record ? `Dein Rekord: ${score.record} in Folge` : 'Tipp: Hör dir den Ruf an!')
        : (correct ? 'Richtig! ' : 'Leider nein. ') + `Das ist ${answer.name}.`;

    const below = (
        <nav className="pokecard_navigation quiz-navigation" aria-label="Quiz">
            <button type="button" className="prev" disabled={!answered} onClick={() => openPokemon(answer.slug)}>
                <img src={spriteUrl(answer.slug)} alt="" />
                <span className="name">Karte ansehen</span>
            </button>
            <div className="center">
                <button type="button" className="close" aria-label="Quiz beenden" onClick={close}><span aria-hidden="true">✕</span></button>
            </div>
            <button type="button" className="next" ref={next_button} disabled={!answered} onClick={next}>
                <span className="arrow" aria-hidden="true">›</span>
                <span className="name">Weiter</span>
            </button>
        </nav>
    );

    return (
        <CardFrame label="Quiz: Wer ist das?" className={'quiz ' + (answered ? 'revealed' : 'guessing')} below={below} close={close}>
            <div className="underlayer inactive quiz-unknown"></div>
            {/* the type colors would give the answer away: they fade in with it */}
            {answered && <div className={'underlayer active ' + typeClass(answer)}></div>}

            <header className="card-head">
                <h2 className="card-name">{answered ? answer.name : 'Wer ist das?'}</h2>
                <div className="card-hp" aria-label={`${score.streak} richtige Antworten in Folge`}><span>Serie</span>{score.streak}</div>
            </header>

            <div className="card-art">
                <Artwork key={answer.id} id={answer.id} slug={answer.slug} name={answered ? answer.name : UNKNOWN} />
                {answered && <div className="shiny shiny-animated"></div>}
                {answered && <div className="types">{answer.types.map(type => <Type key={type} type={type} />)}</div>}
                <div className="actions">
                    <CryButton id={answer.id} label={answered ? `${answer.name} rufen lassen` : 'Ruf anhören'} />
                </div>
            </div>

            <p className="card-strip" role="status">{strip}</p>

            <div className="quiz-options" ref={options} role="group" aria-label="Wer ist das?">
                {choices.map(option => (
                    <button key={option.id} type="button" className={optionClass(option.id)} aria-disabled={answered} onClick={() => choose(option.id)}>
                        {option.name}
                    </button>
                ))}
            </div>
        </CardFrame>
    );
}
