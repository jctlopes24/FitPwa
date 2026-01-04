
import '@testing-library/jest-dom';

if (typeof global !== 'undefined' && global.HTMLElement && !global.HTMLElement.prototype.scrollIntoView) {
	global.HTMLElement.prototype.scrollIntoView = function() {};
}
