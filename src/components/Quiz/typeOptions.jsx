import TypeIcon from '../TypeIcon';

// Props for a QuizCard whose options are types: each one in its color, with its icon
const type_options = {
    optionProps: (option) => ({ style: { '--option-color': `var(--type-${option.id})` } }),
    optionIcon: (option) => <TypeIcon type={option.id} />
};

export default type_options;
