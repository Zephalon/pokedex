import { useSyncExternalStore } from 'react';
import { getPokemonData, isStarred, subscribe } from '../classes/pokemonData';

export const usePokemonData = () => useSyncExternalStore(subscribe, getPokemonData);

export const useStarred = (id) => useSyncExternalStore(subscribe, () => isStarred(id));
