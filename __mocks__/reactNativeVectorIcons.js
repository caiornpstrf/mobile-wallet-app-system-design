const React = require('react');
const { Text } = require('react-native');

const Icon = ({ name, testID }) => React.createElement(Text, { testID }, name);

module.exports = { FontAwesomeFreeSolid: Icon };
module.exports.default = { FontAwesomeFreeSolid: Icon };
