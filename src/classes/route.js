// The url hash holds the slug of the open card, or "quiz"
import { getSpeciesBySlug } from './species';

export function openPokemon(slug) {
    window.location.hash = '#' + slug;
}

export function getRequestedId() {
    return getSpeciesBySlug(window.location.hash.substring(1))?.id ?? false;
}

const QUIZ = 'quiz';

export function openQuiz() {
    window.location.hash = '#' + QUIZ;
}

export const isQuizRequested = () => window.location.hash.substring(1) === QUIZ;

// closes the card or the quiz
export function closePokemon() {
    // replace instead of push, so "back" does not reopen the card
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
}
