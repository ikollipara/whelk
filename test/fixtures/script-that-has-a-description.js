#! /usr/bin/env node

const whelk = require('../../lib/whelk');

whelk({
  friendlyName: __filename,
  description: 'A sample script with a description',
  inputs: {},
  exits: {
    success: {
      description: 'All done'
    }
  },
  fn: async function () {
    console.log('It worked');
  }
})
