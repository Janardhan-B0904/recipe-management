// src/__test__/App.test.js

import React from 'react';
import renderer from 'react-test-renderer';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import 'jest';

import App from '../App'; // Adjust the path as per your project structure
import { initialState } from '../Features/RecipeSlice.js';

// Remove the describe block for "First test" if not needed

describe('App Component', () => {
  const mockStore = configureStore([]);
  let store;

  beforeEach(() => {
    store = mockStore({
      RMS: initialState,
    });
  });

  it('RMS Unit testing ', () => {
    const tree = renderer.create(
      <Provider store={store}>
        <MemoryRouter>
          <App />
        </MemoryRouter>
      </Provider>
    ).toJSON();

    expect(tree).toMatchSnapshot();
  });

  // Optionally, you can add more specific tests for different parts of your App

});
