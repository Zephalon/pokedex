import { Component } from 'react';
import Icon from '../svg/star.svg?react';
import buttonProps from '../classes/buttonProps';
import { isStarred, setStarred } from '../classes/pokemonData';

class Star extends Component {
    constructor(props) {
        super(props);
        this.state = {
            starred: isStarred(props.id)
        };
        this.sync = this.sync.bind(this);
        this.toggleStarred = this.toggleStarred.bind(this);
    }

    componentDidMount() {
        this.listen(this.props.id);
    }

    componentDidUpdate(prev_props) {
        if (this.props.id !== prev_props.id) {
            this.unlisten(prev_props.id);
            this.listen(this.props.id);
        }
    }

    componentWillUnmount() {
        this.unlisten(this.props.id);
    }

    listen(id) {
        window.addEventListener(`update-starred-${id}`, this.sync);
        this.sync();
    }

    unlisten(id) {
        window.removeEventListener(`update-starred-${id}`, this.sync);
    }

    sync() {
        const starred = isStarred(this.props.id);
        if (starred !== this.state.starred) this.setState({ starred });
    }

    toggleStarred(e) {
        setStarred(this.props.id, !this.state.starred);
        e.stopPropagation();
    }

    render() {
        let { starred } = this.state;

        return (
            <div className={'star ' + (starred ? 'starred' : '')} {...buttonProps(this.toggleStarred, 'Favorit', {
                'aria-pressed': starred,
                tabIndex: this.props.focusable === false ? -1 : 0
            })}>
                <Icon />
            </div>
        )
    }
}

export default Star;
