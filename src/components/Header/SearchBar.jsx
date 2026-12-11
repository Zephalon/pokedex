import { Component, createRef } from 'react';

class SearchBar extends Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.input = createRef();
  }

  componentDidUpdate(prev_props) {
    // typing can start right after the search was opened
    if (this.props.show && !prev_props.show) this.input.current.focus();
  }

  updateSearch(event) {
    this.props.update_search(event.target.value);
  }

  render() {
    let { show } = this.props;

    return (
      <div id="search_bar" className={'container ' + (show ? 'active' : 'inactive')}>
        <input type="text" ref={this.input} tabIndex={show ? 0 : -1} aria-label="Pokémon suchen" onChange={this.updateSearch.bind(this)} placeholder="Name vom Pokemon..." />
      </div >
    );
  }
}

export default SearchBar;