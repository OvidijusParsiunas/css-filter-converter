/* eslint-disable @typescript-eslint/no-unused-expressions */
import { ColorParser } from '../../src/colorToFilter/colorParser/colorParser';
import { expect } from 'chai';
import 'mocha';

describe('ColorParser RGB percentage channels (#4)', () => {
  it('maps rgb(100%, 100%, 100%) to [255, 255, 255]', () => {
    const result = ColorParser.validateAndParseRgb('rgb(100%, 100%, 100%)');
    expect(result).to.deep.equal({ color: [255, 255, 255] });
  });

  it('maps rgb(100%, 0%, 50%) to [255, 0, 128]', () => {
    const result = ColorParser.validateAndParseRgb('rgb(100%, 0%, 50%)');
    expect(result).to.deep.equal({ color: [255, 0, 128] });
  });

  it('still accepts unitless 0-255 channels', () => {
    expect(ColorParser.validateAndParseRgb('rgb(255, 0, 128)')).to.deep.equal({ color: [255, 0, 128] });
    expect(ColorParser.validateAndParseRgb('rgb(100, 100, 100)')).to.deep.equal({ color: [100, 100, 100] });
  });

  it('scales space-separated percentage syntax', () => {
    expect(ColorParser.validateAndParseRgb('rgb(100% 0% 50%)')).to.deep.equal({ color: [255, 0, 128] });
  });
});
