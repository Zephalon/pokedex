import { Component } from 'react';
import { artworkUrl, spriteUrl, preloadArtwork, artworkStatus } from '../../classes/assets';

// Shows the (already cached) sprite right away and swaps in the artwork once it is decoded
class Artwork extends Component {
    state = { loaded_id: null };

    componentDidMount() {
        // reset: StrictMode unmounts and remounts the same instance
        this.unmounted = false;
        this.load();
    }

    componentDidUpdate(prev_props) {
        if (prev_props.id !== this.props.id) this.load();
    }

    componentWillUnmount() {
        this.unmounted = true;
    }

    load() {
        const { id } = this.props;
        preloadArtwork(id).then(() => {
            if (!this.unmounted && this.props.id === id) this.setState({ loaded_id: id });
        });
    }

    render() {
        const { id, slug, name } = this.props;
        const status = artworkStatus(id);
        const show_artwork = status === true;

        return (
            <div className={'artwork ' + (status === undefined ? 'loading' : 'loaded') + (show_artwork ? '' : ' sprite')}>
                <img src={show_artwork ? artworkUrl(id) : spriteUrl(slug)} alt={name} />
            </div>
        )
    }
}

export default Artwork;
