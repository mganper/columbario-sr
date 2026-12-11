// Karma configuration file, see link for more information
// https://karma-runner.github.io/6.4/config/configuration-file.html
module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    plugins: [require('karma-jasmine'), require('karma-chrome-launcher')],
    client: {
      jasmine: {},
      clearContext: false,
    },
    reporters: ['progress'],
    browsers: ['ChromeHeadless'],
    restartOnFileChange: true,
  });
};
