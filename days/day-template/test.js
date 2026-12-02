import { expect } from 'chai';
import { getToto} from './controller.js';

context('when the method getToto is called', function () {
   it('returns toto', function () {
       // when
       const result = getToto();

       // then
       expect(result).to.equal('toto');
   });
});
