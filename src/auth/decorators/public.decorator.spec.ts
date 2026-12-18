import { Reflector } from '@nestjs/core';
import { Public, PUBLIC_KEY } from './public.decorator.js';

describe('Public decorator', () => {
  it('marca uma classe ou método como público', () => {
    class PublicController {
      @Public()
      handler() {}
    }

    const reflector = new Reflector();

    expect(reflector.get(PUBLIC_KEY, PublicController.prototype.handler)).toBe(true);
  });
});
