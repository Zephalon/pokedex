import { useEffect, useRef, useState } from 'react';
import { preloadArtwork } from '../classes/assets';
import { QUESTION_COUNT, readRecord, rememberAnswer, writeRecord } from '../classes/quiz';

// The course of a quiz: a run of QUESTION_COUNT rounds, the chosen option, the results so far and the best run.
// createRound(pool, recent) draws a round: { shown, answer, options }
export default function useQuizGame(mode, pool, createRound) {
    // the upcoming round is drawn in advance, so its artwork is loaded when it starts
    const [rounds, setRounds] = useState(() => {
        const first = createRound(pool);
        return [first, createRound(pool, [first.shown[0].id])];
    });
    const [choice, setChoice] = useState(null);
    // true or false per answered round of this run
    const [results, setResults] = useState([]);
    const [finished, setFinished] = useState(false);
    const [record, setRecord] = useState(() => readRecord(mode));
    // the record before this run: the result tells whether it was beaten
    const [previous_record, setPreviousRecord] = useState(record);
    const recent = useRef([]);

    const [round, upcoming] = rounds;
    const answered = choice !== null;
    const score = results.filter(Boolean).length;

    useEffect(() => {
        upcoming.shown.forEach(species => preloadArtwork(species.id));
    }, [upcoming]);

    const choose = (id) => {
        if (answered) return;

        const correct = id === round.answer.id;
        const new_score = score + Number(correct);
        if (new_score > record) {
            writeRecord(mode, new_score);
            setRecord(new_score);
        }

        recent.current = rememberAnswer(recent.current, round.shown[0].id, pool.length);
        setChoice(id);
        setResults([...results, correct]);
    };

    // the round after the last one is drawn as well: it opens the next run
    const next = () => {
        setChoice(null);
        setRounds([upcoming, createRound(pool, [...recent.current, upcoming.shown[0].id])]);
        if (results.length === QUESTION_COUNT) setFinished(true);
    };

    const restart = () => {
        setResults([]);
        setFinished(false);
        setPreviousRecord(record);
    };

    return {
        round, choice, answered, correct: choice === round.answer.id, choose, next, restart,
        results, score, record, finished,
        // 1-based, the round on the card
        number: results.length + (answered ? 0 : 1),
        last: results.length === QUESTION_COUNT,
        new_record: record > previous_record
    };
}
