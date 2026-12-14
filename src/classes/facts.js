// Size, weight and habitat in words and comparisons a child can picture.
// The reference values are rounded on purpose: they are meant to give a feeling, not a measurement.
export const CHILD = { label: 'Kind (8 Jahre)', height: 1.3, weight: 30 };

const WEIGHTS = [
    { below: 1, unit: 0.1, one: 'Tafel Schokolade', many: 'Tafeln Schokolade' },
    { below: 30, unit: 1, one: 'Milchtüte', many: 'Milchtüten' },
    { below: 1500, unit: CHILD.weight, one: 'Kind', many: 'Kinder' },
    { below: Infinity, unit: 1500, one: 'Auto', many: 'Autos' }
];

export const HABITATS = {
    'cave': 'Höhlen',
    'forest': 'Wald',
    'grassland': 'Wiesen',
    'mountain': 'Gebirge',
    'rare': 'selten zu finden',
    'rough-terrain': 'raues Gelände',
    'sea': 'Meer',
    'urban': 'Stadt',
    'waters-edge': 'am Wasser'
};

const decimal = (value) => value.toLocaleString('de-DE', { maximumFractionDigits: 1 });

// PokeAPI stores decimetres and hectograms
export const toMeters = (height) => height / 10;
export const toKilograms = (weight) => weight / 10;

export const formatHeight = (meters) => `${decimal(meters)} m`;
export const formatWeight = (kilograms) => `${decimal(kilograms)} kg`;

export function compareWeight(kilograms) {
    const reference = WEIGHTS.find(entry => kilograms < entry.below);
    const count = Math.max(1, Math.round(kilograms / reference.unit));
    return `wie ${count} ${count === 1 ? reference.one : reference.many}`;
}

export const getRank = (species_data) => species_data?.is_mythical ? 'Mysteriös' : species_data?.is_legendary ? 'Legendär' : null;
