const { exec } = require('child_process');

function run(userInput) {
  exec(userInput);
  return eval(userInput);
}

module.exports = run;
