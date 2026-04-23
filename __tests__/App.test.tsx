/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App.tsx';

jest.mock('react-native-vector-icons/Ionicons', () => {
  const ReactNative = require('react-native');
  return function IoniconsMock(props) {
    return <ReactNative.Text>{props.name}</ReactNative.Text>;
  };
});

test('renders correctly', async () => {
  let appRenderer;
  await ReactTestRenderer.act(() => {
    appRenderer = ReactTestRenderer.create(<App />);
  });

  const renderedTexts = appRenderer.root.findAllByType('Text').map(node => node.props.children);
  expect(renderedTexts).toContain('Developed by Manish');
  expect(renderedTexts).toContain('home-outline');
  expect(renderedTexts).toContain('cart-outline');
});
