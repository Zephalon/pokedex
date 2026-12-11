import { Component } from 'react';
import Icon from '../../svg/search.svg?react';
import buttonProps from '../../classes/buttonProps';

class SearchButton extends Component {
  constructor(props) {
    super(props);
    this.state = {
        active: false,
    };
  }

  toggleSearchBar() {
    this.setState((state, props) => {
      return {
        active: !state.active
      };
    }, () => {this.props.set_searchbar(this.state.active)});
  }

  render() {
    let { active } = this.state;

    return (
        <div className={'search option ' + (active ? 'active' : 'inactive')} {...buttonProps(this.toggleSearchBar.bind(this), 'Suche', { 'aria-expanded': active })}>
            <Icon />
        </div>
    );
  }
}

export default SearchButton;