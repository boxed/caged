(function(scope){
'use strict';

function F(arity, fun, wrapper) {
  wrapper.a = arity;
  wrapper.f = fun;
  return wrapper;
}

function F2(fun) {
  return F(2, fun, function(a) { return function(b) { return fun(a,b); }; })
}
function F3(fun) {
  return F(3, fun, function(a) {
    return function(b) { return function(c) { return fun(a, b, c); }; };
  });
}
function F4(fun) {
  return F(4, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return fun(a, b, c, d); }; }; };
  });
}
function F5(fun) {
  return F(5, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return fun(a, b, c, d, e); }; }; }; };
  });
}
function F6(fun) {
  return F(6, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return fun(a, b, c, d, e, f); }; }; }; }; };
  });
}
function F7(fun) {
  return F(7, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return fun(a, b, c, d, e, f, g); }; }; }; }; }; };
  });
}
function F8(fun) {
  return F(8, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) {
    return fun(a, b, c, d, e, f, g, h); }; }; }; }; }; }; };
  });
}
function F9(fun) {
  return F(9, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) { return function(i) {
    return fun(a, b, c, d, e, f, g, h, i); }; }; }; }; }; }; }; };
  });
}

function A2(fun, a, b) {
  return fun.a === 2 ? fun.f(a, b) : fun(a)(b);
}
function A3(fun, a, b, c) {
  return fun.a === 3 ? fun.f(a, b, c) : fun(a)(b)(c);
}
function A4(fun, a, b, c, d) {
  return fun.a === 4 ? fun.f(a, b, c, d) : fun(a)(b)(c)(d);
}
function A5(fun, a, b, c, d, e) {
  return fun.a === 5 ? fun.f(a, b, c, d, e) : fun(a)(b)(c)(d)(e);
}
function A6(fun, a, b, c, d, e, f) {
  return fun.a === 6 ? fun.f(a, b, c, d, e, f) : fun(a)(b)(c)(d)(e)(f);
}
function A7(fun, a, b, c, d, e, f, g) {
  return fun.a === 7 ? fun.f(a, b, c, d, e, f, g) : fun(a)(b)(c)(d)(e)(f)(g);
}
function A8(fun, a, b, c, d, e, f, g, h) {
  return fun.a === 8 ? fun.f(a, b, c, d, e, f, g, h) : fun(a)(b)(c)(d)(e)(f)(g)(h);
}
function A9(fun, a, b, c, d, e, f, g, h, i) {
  return fun.a === 9 ? fun.f(a, b, c, d, e, f, g, h, i) : fun(a)(b)(c)(d)(e)(f)(g)(h)(i);
}




var _JsArray_empty = [];

function _JsArray_singleton(value)
{
    return [value];
}

function _JsArray_length(array)
{
    return array.length;
}

var _JsArray_initialize = F3(function(size, offset, func)
{
    var result = new Array(size);

    for (var i = 0; i < size; i++)
    {
        result[i] = func(offset + i);
    }

    return result;
});

var _JsArray_initializeFromList = F2(function (max, ls)
{
    var result = new Array(max);

    for (var i = 0; i < max && ls.b; i++)
    {
        result[i] = ls.a;
        ls = ls.b;
    }

    result.length = i;
    return _Utils_Tuple2(result, ls);
});

var _JsArray_unsafeGet = F2(function(index, array)
{
    return array[index];
});

var _JsArray_unsafeSet = F3(function(index, value, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[index] = value;
    return result;
});

var _JsArray_push = F2(function(value, array)
{
    var length = array.length;
    var result = new Array(length + 1);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[length] = value;
    return result;
});

var _JsArray_foldl = F3(function(func, acc, array)
{
    var length = array.length;

    for (var i = 0; i < length; i++)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_foldr = F3(function(func, acc, array)
{
    for (var i = array.length - 1; i >= 0; i--)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_map = F2(function(func, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = func(array[i]);
    }

    return result;
});

var _JsArray_indexedMap = F3(function(func, offset, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = A2(func, offset + i, array[i]);
    }

    return result;
});

var _JsArray_slice = F3(function(from, to, array)
{
    return array.slice(from, to);
});

var _JsArray_appendN = F3(function(n, dest, source)
{
    var destLen = dest.length;
    var itemsToCopy = n - destLen;

    if (itemsToCopy > source.length)
    {
        itemsToCopy = source.length;
    }

    var size = destLen + itemsToCopy;
    var result = new Array(size);

    for (var i = 0; i < destLen; i++)
    {
        result[i] = dest[i];
    }

    for (var i = 0; i < itemsToCopy; i++)
    {
        result[i + destLen] = source[i];
    }

    return result;
});



// LOG

var _Debug_log = F2(function(tag, value)
{
	return value;
});

var _Debug_log_UNUSED = F2(function(tag, value)
{
	console.log(tag + ': ' + _Debug_toString(value));
	return value;
});


// TODOS

function _Debug_todo(moduleName, region)
{
	return function(message) {
		_Debug_crash(8, moduleName, region, message);
	};
}

function _Debug_todoCase(moduleName, region, value)
{
	return function(message) {
		_Debug_crash(9, moduleName, region, value, message);
	};
}


// TO STRING

function _Debug_toString(value)
{
	return '<internals>';
}

function _Debug_toString_UNUSED(value)
{
	return _Debug_toAnsiString(false, value);
}

function _Debug_toAnsiString(ansi, value)
{
	if (typeof value === 'function')
	{
		return _Debug_internalColor(ansi, '<function>');
	}

	if (typeof value === 'boolean')
	{
		return _Debug_ctorColor(ansi, value ? 'True' : 'False');
	}

	if (typeof value === 'number')
	{
		return _Debug_numberColor(ansi, value + '');
	}

	if (value instanceof String)
	{
		return _Debug_charColor(ansi, "'" + _Debug_addSlashes(value, true) + "'");
	}

	if (typeof value === 'string')
	{
		return _Debug_stringColor(ansi, '"' + _Debug_addSlashes(value, false) + '"');
	}

	if (typeof value === 'object' && '$' in value)
	{
		var tag = value.$;

		if (typeof tag === 'number')
		{
			return _Debug_internalColor(ansi, '<internals>');
		}

		if (tag[0] === '#')
		{
			var output = [];
			for (var k in value)
			{
				if (k === '$') continue;
				output.push(_Debug_toAnsiString(ansi, value[k]));
			}
			return '(' + output.join(',') + ')';
		}

		if (tag === 'Set_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Set')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Set$toList(value));
		}

		if (tag === 'RBNode_elm_builtin' || tag === 'RBEmpty_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Dict')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Dict$toList(value));
		}

		if (tag === 'Array_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Array')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Array$toList(value));
		}

		if (tag === '::' || tag === '[]')
		{
			var output = '[';

			value.b && (output += _Debug_toAnsiString(ansi, value.a), value = value.b)

			for (; value.b; value = value.b) // WHILE_CONS
			{
				output += ',' + _Debug_toAnsiString(ansi, value.a);
			}
			return output + ']';
		}

		var output = '';
		for (var i in value)
		{
			if (i === '$') continue;
			var str = _Debug_toAnsiString(ansi, value[i]);
			var c0 = str[0];
			var parenless = c0 === '{' || c0 === '(' || c0 === '[' || c0 === '<' || c0 === '"' || str.indexOf(' ') < 0;
			output += ' ' + (parenless ? str : '(' + str + ')');
		}
		return _Debug_ctorColor(ansi, tag) + output;
	}

	if (typeof DataView === 'function' && value instanceof DataView)
	{
		return _Debug_stringColor(ansi, '<' + value.byteLength + ' bytes>');
	}

	if (typeof File !== 'undefined' && value instanceof File)
	{
		return _Debug_internalColor(ansi, '<' + value.name + '>');
	}

	if (typeof value === 'object')
	{
		var output = [];
		for (var key in value)
		{
			var field = key[0] === '_' ? key.slice(1) : key;
			output.push(_Debug_fadeColor(ansi, field) + ' = ' + _Debug_toAnsiString(ansi, value[key]));
		}
		if (output.length === 0)
		{
			return '{}';
		}
		return '{ ' + output.join(', ') + ' }';
	}

	return _Debug_internalColor(ansi, '<internals>');
}

function _Debug_addSlashes(str, isChar)
{
	var s = str
		.replace(/\\/g, '\\\\')
		.replace(/\n/g, '\\n')
		.replace(/\t/g, '\\t')
		.replace(/\r/g, '\\r')
		.replace(/\v/g, '\\v')
		.replace(/\0/g, '\\0');

	if (isChar)
	{
		return s.replace(/\'/g, '\\\'');
	}
	else
	{
		return s.replace(/\"/g, '\\"');
	}
}

function _Debug_ctorColor(ansi, string)
{
	return ansi ? '\x1b[96m' + string + '\x1b[0m' : string;
}

function _Debug_numberColor(ansi, string)
{
	return ansi ? '\x1b[95m' + string + '\x1b[0m' : string;
}

function _Debug_stringColor(ansi, string)
{
	return ansi ? '\x1b[93m' + string + '\x1b[0m' : string;
}

function _Debug_charColor(ansi, string)
{
	return ansi ? '\x1b[92m' + string + '\x1b[0m' : string;
}

function _Debug_fadeColor(ansi, string)
{
	return ansi ? '\x1b[37m' + string + '\x1b[0m' : string;
}

function _Debug_internalColor(ansi, string)
{
	return ansi ? '\x1b[36m' + string + '\x1b[0m' : string;
}

function _Debug_toHexDigit(n)
{
	return String.fromCharCode(n < 10 ? 48 + n : 55 + n);
}


// CRASH


function _Debug_crash(identifier)
{
	throw new Error('https://github.com/elm/core/blob/1.0.0/hints/' + identifier + '.md');
}


function _Debug_crash_UNUSED(identifier, fact1, fact2, fact3, fact4)
{
	switch(identifier)
	{
		case 0:
			throw new Error('What node should I take over? In JavaScript I need something like:\n\n    Elm.Main.init({\n        node: document.getElementById("elm-node")\n    })\n\nYou need to do this with any Browser.sandbox or Browser.element program.');

		case 1:
			throw new Error('Browser.application programs cannot handle URLs like this:\n\n    ' + document.location.href + '\n\nWhat is the root? The root of your file system? Try looking at this program with `elm reactor` or some other server.');

		case 2:
			var jsonErrorString = fact1;
			throw new Error('Problem with the flags given to your Elm program on initialization.\n\n' + jsonErrorString);

		case 3:
			var portName = fact1;
			throw new Error('There can only be one port named `' + portName + '`, but your program has multiple.');

		case 4:
			var portName = fact1;
			var problem = fact2;
			throw new Error('Trying to send an unexpected type of value through port `' + portName + '`:\n' + problem);

		case 5:
			throw new Error('Trying to use `(==)` on functions.\nThere is no way to know if functions are "the same" in the Elm sense.\nRead more about this at https://package.elm-lang.org/packages/elm/core/latest/Basics#== which describes why it is this way and what the better version will look like.');

		case 6:
			var moduleName = fact1;
			throw new Error('Your page is loading multiple Elm scripts with a module named ' + moduleName + '. Maybe a duplicate script is getting loaded accidentally? If not, rename one of them so I know which is which!');

		case 8:
			var moduleName = fact1;
			var region = fact2;
			var message = fact3;
			throw new Error('TODO in module `' + moduleName + '` ' + _Debug_regionToString(region) + '\n\n' + message);

		case 9:
			var moduleName = fact1;
			var region = fact2;
			var value = fact3;
			var message = fact4;
			throw new Error(
				'TODO in module `' + moduleName + '` from the `case` expression '
				+ _Debug_regionToString(region) + '\n\nIt received the following value:\n\n    '
				+ _Debug_toString(value).replace('\n', '\n    ')
				+ '\n\nBut the branch that handles it says:\n\n    ' + message.replace('\n', '\n    ')
			);

		case 10:
			throw new Error('Bug in https://github.com/elm/virtual-dom/issues');

		case 11:
			throw new Error('Cannot perform mod 0. Division by zero error.');
	}
}

function _Debug_regionToString(region)
{
	if (region.bF.a3 === region.bU.a3)
	{
		return 'on line ' + region.bF.a3;
	}
	return 'on lines ' + region.bF.a3 + ' through ' + region.bU.a3;
}



// EQUALITY

function _Utils_eq(x, y)
{
	for (
		var pair, stack = [], isEqual = _Utils_eqHelp(x, y, 0, stack);
		isEqual && (pair = stack.pop());
		isEqual = _Utils_eqHelp(pair.a, pair.b, 0, stack)
		)
	{}

	return isEqual;
}

function _Utils_eqHelp(x, y, depth, stack)
{
	if (x === y)
	{
		return true;
	}

	if (typeof x !== 'object' || x === null || y === null)
	{
		typeof x === 'function' && _Debug_crash(5);
		return false;
	}

	if (depth > 100)
	{
		stack.push(_Utils_Tuple2(x,y));
		return true;
	}

	/**_UNUSED/
	if (x.$ === 'Set_elm_builtin')
	{
		x = $elm$core$Set$toList(x);
		y = $elm$core$Set$toList(y);
	}
	if (x.$ === 'RBNode_elm_builtin' || x.$ === 'RBEmpty_elm_builtin')
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	/**/
	if (x.$ < 0)
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	for (var key in x)
	{
		if (!_Utils_eqHelp(x[key], y[key], depth + 1, stack))
		{
			return false;
		}
	}
	return true;
}

var _Utils_equal = F2(_Utils_eq);
var _Utils_notEqual = F2(function(a, b) { return !_Utils_eq(a,b); });



// COMPARISONS

// Code in Generate/JavaScript.hs, Basics.js, and List.js depends on
// the particular integer values assigned to LT, EQ, and GT.

function _Utils_cmp(x, y, ord)
{
	if (typeof x !== 'object')
	{
		return x === y ? /*EQ*/ 0 : x < y ? /*LT*/ -1 : /*GT*/ 1;
	}

	/**_UNUSED/
	if (x instanceof String)
	{
		var a = x.valueOf();
		var b = y.valueOf();
		return a === b ? 0 : a < b ? -1 : 1;
	}
	//*/

	/**/
	if (typeof x.$ === 'undefined')
	//*/
	/**_UNUSED/
	if (x.$[0] === '#')
	//*/
	{
		return (ord = _Utils_cmp(x.a, y.a))
			? ord
			: (ord = _Utils_cmp(x.b, y.b))
				? ord
				: _Utils_cmp(x.c, y.c);
	}

	// traverse conses until end of a list or a mismatch
	for (; x.b && y.b && !(ord = _Utils_cmp(x.a, y.a)); x = x.b, y = y.b) {} // WHILE_CONSES
	return ord || (x.b ? /*GT*/ 1 : y.b ? /*LT*/ -1 : /*EQ*/ 0);
}

var _Utils_lt = F2(function(a, b) { return _Utils_cmp(a, b) < 0; });
var _Utils_le = F2(function(a, b) { return _Utils_cmp(a, b) < 1; });
var _Utils_gt = F2(function(a, b) { return _Utils_cmp(a, b) > 0; });
var _Utils_ge = F2(function(a, b) { return _Utils_cmp(a, b) >= 0; });

var _Utils_compare = F2(function(x, y)
{
	var n = _Utils_cmp(x, y);
	return n < 0 ? $elm$core$Basics$LT : n ? $elm$core$Basics$GT : $elm$core$Basics$EQ;
});


// COMMON VALUES

var _Utils_Tuple0 = 0;
var _Utils_Tuple0_UNUSED = { $: '#0' };

function _Utils_Tuple2(a, b) { return { a: a, b: b }; }
function _Utils_Tuple2_UNUSED(a, b) { return { $: '#2', a: a, b: b }; }

function _Utils_Tuple3(a, b, c) { return { a: a, b: b, c: c }; }
function _Utils_Tuple3_UNUSED(a, b, c) { return { $: '#3', a: a, b: b, c: c }; }

function _Utils_chr(c) { return c; }
function _Utils_chr_UNUSED(c) { return new String(c); }


// RECORDS

function _Utils_update(oldRecord, updatedFields)
{
	var newRecord = {};

	for (var key in oldRecord)
	{
		newRecord[key] = oldRecord[key];
	}

	for (var key in updatedFields)
	{
		newRecord[key] = updatedFields[key];
	}

	return newRecord;
}


// APPEND

var _Utils_append = F2(_Utils_ap);

function _Utils_ap(xs, ys)
{
	// append Strings
	if (typeof xs === 'string')
	{
		return xs + ys;
	}

	// append Lists
	if (!xs.b)
	{
		return ys;
	}
	var root = _List_Cons(xs.a, ys);
	xs = xs.b
	for (var curr = root; xs.b; xs = xs.b) // WHILE_CONS
	{
		curr = curr.b = _List_Cons(xs.a, ys);
	}
	return root;
}



var _List_Nil = { $: 0 };
var _List_Nil_UNUSED = { $: '[]' };

function _List_Cons(hd, tl) { return { $: 1, a: hd, b: tl }; }
function _List_Cons_UNUSED(hd, tl) { return { $: '::', a: hd, b: tl }; }


var _List_cons = F2(_List_Cons);

function _List_fromArray(arr)
{
	var out = _List_Nil;
	for (var i = arr.length; i--; )
	{
		out = _List_Cons(arr[i], out);
	}
	return out;
}

function _List_toArray(xs)
{
	for (var out = []; xs.b; xs = xs.b) // WHILE_CONS
	{
		out.push(xs.a);
	}
	return out;
}

var _List_map2 = F3(function(f, xs, ys)
{
	for (var arr = []; xs.b && ys.b; xs = xs.b, ys = ys.b) // WHILE_CONSES
	{
		arr.push(A2(f, xs.a, ys.a));
	}
	return _List_fromArray(arr);
});

var _List_map3 = F4(function(f, xs, ys, zs)
{
	for (var arr = []; xs.b && ys.b && zs.b; xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A3(f, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map4 = F5(function(f, ws, xs, ys, zs)
{
	for (var arr = []; ws.b && xs.b && ys.b && zs.b; ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A4(f, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_sortBy = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		return _Utils_cmp(f(a), f(b));
	}));
});

var _List_sortWith = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		var ord = A2(f, a, b);
		return ord === $elm$core$Basics$EQ ? 0 : ord === $elm$core$Basics$LT ? -1 : 1;
	}));
});



// MATH

var _Basics_add = F2(function(a, b) { return a + b; });
var _Basics_sub = F2(function(a, b) { return a - b; });
var _Basics_mul = F2(function(a, b) { return a * b; });
var _Basics_fdiv = F2(function(a, b) { return a / b; });
var _Basics_idiv = F2(function(a, b) { return (a / b) | 0; });
var _Basics_pow = F2(Math.pow);

var _Basics_remainderBy = F2(function(b, a) { return a % b; });

// https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/divmodnote-letter.pdf
var _Basics_modBy = F2(function(modulus, x)
{
	var answer = x % modulus;
	return modulus === 0
		? _Debug_crash(11)
		:
	((answer > 0 && modulus < 0) || (answer < 0 && modulus > 0))
		? answer + modulus
		: answer;
});


// TRIGONOMETRY

var _Basics_pi = Math.PI;
var _Basics_e = Math.E;
var _Basics_cos = Math.cos;
var _Basics_sin = Math.sin;
var _Basics_tan = Math.tan;
var _Basics_acos = Math.acos;
var _Basics_asin = Math.asin;
var _Basics_atan = Math.atan;
var _Basics_atan2 = F2(Math.atan2);


// MORE MATH

function _Basics_toFloat(x) { return x; }
function _Basics_truncate(n) { return n | 0; }
function _Basics_isInfinite(n) { return n === Infinity || n === -Infinity; }

var _Basics_ceiling = Math.ceil;
var _Basics_floor = Math.floor;
var _Basics_round = Math.round;
var _Basics_sqrt = Math.sqrt;
var _Basics_log = Math.log;
var _Basics_isNaN = isNaN;


// BOOLEANS

function _Basics_not(bool) { return !bool; }
var _Basics_and = F2(function(a, b) { return a && b; });
var _Basics_or  = F2(function(a, b) { return a || b; });
var _Basics_xor = F2(function(a, b) { return a !== b; });



var _String_cons = F2(function(chr, str)
{
	return chr + str;
});

function _String_uncons(string)
{
	var word = string.charCodeAt(0);
	return !isNaN(word)
		? $elm$core$Maybe$Just(
			0xD800 <= word && word <= 0xDBFF
				? _Utils_Tuple2(_Utils_chr(string[0] + string[1]), string.slice(2))
				: _Utils_Tuple2(_Utils_chr(string[0]), string.slice(1))
		)
		: $elm$core$Maybe$Nothing;
}

var _String_append = F2(function(a, b)
{
	return a + b;
});

function _String_length(str)
{
	return str.length;
}

var _String_map = F2(function(func, string)
{
	var len = string.length;
	var array = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = string.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			array[i] = func(_Utils_chr(string[i] + string[i+1]));
			i += 2;
			continue;
		}
		array[i] = func(_Utils_chr(string[i]));
		i++;
	}
	return array.join('');
});

var _String_filter = F2(function(isGood, str)
{
	var arr = [];
	var len = str.length;
	var i = 0;
	while (i < len)
	{
		var char = str[i];
		var word = str.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += str[i];
			i++;
		}

		if (isGood(_Utils_chr(char)))
		{
			arr.push(char);
		}
	}
	return arr.join('');
});

function _String_reverse(str)
{
	var len = str.length;
	var arr = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = str.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			arr[len - i] = str[i + 1];
			i++;
			arr[len - i] = str[i - 1];
			i++;
		}
		else
		{
			arr[len - i] = str[i];
			i++;
		}
	}
	return arr.join('');
}

var _String_foldl = F3(function(func, state, string)
{
	var len = string.length;
	var i = 0;
	while (i < len)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += string[i];
			i++;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_foldr = F3(function(func, state, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_split = F2(function(sep, str)
{
	return str.split(sep);
});

var _String_join = F2(function(sep, strs)
{
	return strs.join(sep);
});

var _String_slice = F3(function(start, end, str) {
	return str.slice(start, end);
});

function _String_trim(str)
{
	return str.trim();
}

function _String_trimLeft(str)
{
	return str.replace(/^\s+/, '');
}

function _String_trimRight(str)
{
	return str.replace(/\s+$/, '');
}

function _String_words(str)
{
	return _List_fromArray(str.trim().split(/\s+/g));
}

function _String_lines(str)
{
	return _List_fromArray(str.split(/\r\n|\r|\n/g));
}

function _String_toUpper(str)
{
	return str.toUpperCase();
}

function _String_toLower(str)
{
	return str.toLowerCase();
}

var _String_any = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (isGood(_Utils_chr(char)))
		{
			return true;
		}
	}
	return false;
});

var _String_all = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (!isGood(_Utils_chr(char)))
		{
			return false;
		}
	}
	return true;
});

var _String_contains = F2(function(sub, str)
{
	return str.indexOf(sub) > -1;
});

var _String_startsWith = F2(function(sub, str)
{
	return str.indexOf(sub) === 0;
});

var _String_endsWith = F2(function(sub, str)
{
	return str.length >= sub.length &&
		str.lastIndexOf(sub) === str.length - sub.length;
});

var _String_indexes = F2(function(sub, str)
{
	var subLen = sub.length;

	if (subLen < 1)
	{
		return _List_Nil;
	}

	var i = 0;
	var is = [];

	while ((i = str.indexOf(sub, i)) > -1)
	{
		is.push(i);
		i = i + subLen;
	}

	return _List_fromArray(is);
});


// TO STRING

function _String_fromNumber(number)
{
	return number + '';
}


// INT CONVERSIONS

function _String_toInt(str)
{
	var total = 0;
	var code0 = str.charCodeAt(0);
	var start = code0 == 0x2B /* + */ || code0 == 0x2D /* - */ ? 1 : 0;

	for (var i = start; i < str.length; ++i)
	{
		var code = str.charCodeAt(i);
		if (code < 0x30 || 0x39 < code)
		{
			return $elm$core$Maybe$Nothing;
		}
		total = 10 * total + code - 0x30;
	}

	return i == start
		? $elm$core$Maybe$Nothing
		: $elm$core$Maybe$Just(code0 == 0x2D ? -total : total);
}


// FLOAT CONVERSIONS

function _String_toFloat(s)
{
	// check if it is a hex, octal, or binary number
	if (s.length === 0 || /[\sxbo]/.test(s))
	{
		return $elm$core$Maybe$Nothing;
	}
	var n = +s;
	// faster isNaN check
	return n === n ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
}

function _String_fromList(chars)
{
	return _List_toArray(chars).join('');
}




function _Char_toCode(char)
{
	var code = char.charCodeAt(0);
	if (0xD800 <= code && code <= 0xDBFF)
	{
		return (code - 0xD800) * 0x400 + char.charCodeAt(1) - 0xDC00 + 0x10000
	}
	return code;
}

function _Char_fromCode(code)
{
	return _Utils_chr(
		(code < 0 || 0x10FFFF < code)
			? '\uFFFD'
			:
		(code <= 0xFFFF)
			? String.fromCharCode(code)
			:
		(code -= 0x10000,
			String.fromCharCode(Math.floor(code / 0x400) + 0xD800, code % 0x400 + 0xDC00)
		)
	);
}

function _Char_toUpper(char)
{
	return _Utils_chr(char.toUpperCase());
}

function _Char_toLower(char)
{
	return _Utils_chr(char.toLowerCase());
}

function _Char_toLocaleUpper(char)
{
	return _Utils_chr(char.toLocaleUpperCase());
}

function _Char_toLocaleLower(char)
{
	return _Utils_chr(char.toLocaleLowerCase());
}



/**_UNUSED/
function _Json_errorToString(error)
{
	return $elm$json$Json$Decode$errorToString(error);
}
//*/


// CORE DECODERS

function _Json_succeed(msg)
{
	return {
		$: 0,
		a: msg
	};
}

function _Json_fail(msg)
{
	return {
		$: 1,
		a: msg
	};
}

function _Json_decodePrim(decoder)
{
	return { $: 2, b: decoder };
}

var _Json_decodeInt = _Json_decodePrim(function(value) {
	return (typeof value !== 'number')
		? _Json_expecting('an INT', value)
		:
	(-2147483647 < value && value < 2147483647 && (value | 0) === value)
		? $elm$core$Result$Ok(value)
		:
	(isFinite(value) && !(value % 1))
		? $elm$core$Result$Ok(value)
		: _Json_expecting('an INT', value);
});

var _Json_decodeBool = _Json_decodePrim(function(value) {
	return (typeof value === 'boolean')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a BOOL', value);
});

var _Json_decodeFloat = _Json_decodePrim(function(value) {
	return (typeof value === 'number')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a FLOAT', value);
});

var _Json_decodeValue = _Json_decodePrim(function(value) {
	return $elm$core$Result$Ok(_Json_wrap(value));
});

var _Json_decodeString = _Json_decodePrim(function(value) {
	return (typeof value === 'string')
		? $elm$core$Result$Ok(value)
		: (value instanceof String)
			? $elm$core$Result$Ok(value + '')
			: _Json_expecting('a STRING', value);
});

function _Json_decodeList(decoder) { return { $: 3, b: decoder }; }
function _Json_decodeArray(decoder) { return { $: 4, b: decoder }; }

function _Json_decodeNull(value) { return { $: 5, c: value }; }

var _Json_decodeField = F2(function(field, decoder)
{
	return {
		$: 6,
		d: field,
		b: decoder
	};
});

var _Json_decodeIndex = F2(function(index, decoder)
{
	return {
		$: 7,
		e: index,
		b: decoder
	};
});

function _Json_decodeKeyValuePairs(decoder)
{
	return {
		$: 8,
		b: decoder
	};
}

function _Json_mapMany(f, decoders)
{
	return {
		$: 9,
		f: f,
		g: decoders
	};
}

var _Json_andThen = F2(function(callback, decoder)
{
	return {
		$: 10,
		b: decoder,
		h: callback
	};
});

function _Json_oneOf(decoders)
{
	return {
		$: 11,
		g: decoders
	};
}


// DECODING OBJECTS

var _Json_map1 = F2(function(f, d1)
{
	return _Json_mapMany(f, [d1]);
});

var _Json_map2 = F3(function(f, d1, d2)
{
	return _Json_mapMany(f, [d1, d2]);
});

var _Json_map3 = F4(function(f, d1, d2, d3)
{
	return _Json_mapMany(f, [d1, d2, d3]);
});

var _Json_map4 = F5(function(f, d1, d2, d3, d4)
{
	return _Json_mapMany(f, [d1, d2, d3, d4]);
});

var _Json_map5 = F6(function(f, d1, d2, d3, d4, d5)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5]);
});

var _Json_map6 = F7(function(f, d1, d2, d3, d4, d5, d6)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6]);
});

var _Json_map7 = F8(function(f, d1, d2, d3, d4, d5, d6, d7)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7]);
});

var _Json_map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});


// DECODE

var _Json_runOnString = F2(function(decoder, string)
{
	try
	{
		var value = JSON.parse(string);
		return _Json_runHelp(decoder, value);
	}
	catch (e)
	{
		return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'This is not valid JSON! ' + e.message, _Json_wrap(string)));
	}
});

var _Json_run = F2(function(decoder, value)
{
	return _Json_runHelp(decoder, _Json_unwrap(value));
});

function _Json_runHelp(decoder, value)
{
	switch (decoder.$)
	{
		case 2:
			return decoder.b(value);

		case 5:
			return (value === null)
				? $elm$core$Result$Ok(decoder.c)
				: _Json_expecting('null', value);

		case 3:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('a LIST', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _List_fromArray);

		case 4:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _Json_toElmArray);

		case 6:
			var field = decoder.d;
			if (typeof value !== 'object' || value === null || !(field in value))
			{
				return _Json_expecting('an OBJECT with a field named `' + field + '`', value);
			}
			var result = _Json_runHelp(decoder.b, value[field]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, field, result.a));

		case 7:
			var index = decoder.e;
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			if (index >= value.length)
			{
				return _Json_expecting('a LONGER array. Need index ' + index + ' but only see ' + value.length + ' entries', value);
			}
			var result = _Json_runHelp(decoder.b, value[index]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, index, result.a));

		case 8:
			if (typeof value !== 'object' || value === null || _Json_isArray(value))
			{
				return _Json_expecting('an OBJECT', value);
			}

			var keyValuePairs = _List_Nil;
			// TODO test perf of Object.keys and switch when support is good enough
			for (var key in value)
			{
				if (value.hasOwnProperty(key))
				{
					var result = _Json_runHelp(decoder.b, value[key]);
					if (!$elm$core$Result$isOk(result))
					{
						return $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, key, result.a));
					}
					keyValuePairs = _List_Cons(_Utils_Tuple2(key, result.a), keyValuePairs);
				}
			}
			return $elm$core$Result$Ok($elm$core$List$reverse(keyValuePairs));

		case 9:
			var answer = decoder.f;
			var decoders = decoder.g;
			for (var i = 0; i < decoders.length; i++)
			{
				var result = _Json_runHelp(decoders[i], value);
				if (!$elm$core$Result$isOk(result))
				{
					return result;
				}
				answer = answer(result.a);
			}
			return $elm$core$Result$Ok(answer);

		case 10:
			var result = _Json_runHelp(decoder.b, value);
			return (!$elm$core$Result$isOk(result))
				? result
				: _Json_runHelp(decoder.h(result.a), value);

		case 11:
			var errors = _List_Nil;
			for (var temp = decoder.g; temp.b; temp = temp.b) // WHILE_CONS
			{
				var result = _Json_runHelp(temp.a, value);
				if ($elm$core$Result$isOk(result))
				{
					return result;
				}
				errors = _List_Cons(result.a, errors);
			}
			return $elm$core$Result$Err($elm$json$Json$Decode$OneOf($elm$core$List$reverse(errors)));

		case 1:
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, decoder.a, _Json_wrap(value)));

		case 0:
			return $elm$core$Result$Ok(decoder.a);
	}
}

function _Json_runArrayDecoder(decoder, value, toElmValue)
{
	var len = value.length;
	var array = new Array(len);
	for (var i = 0; i < len; i++)
	{
		var result = _Json_runHelp(decoder, value[i]);
		if (!$elm$core$Result$isOk(result))
		{
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, i, result.a));
		}
		array[i] = result.a;
	}
	return $elm$core$Result$Ok(toElmValue(array));
}

function _Json_isArray(value)
{
	return Array.isArray(value) || (typeof FileList !== 'undefined' && value instanceof FileList);
}

function _Json_toElmArray(array)
{
	return A2($elm$core$Array$initialize, array.length, function(i) { return array[i]; });
}

function _Json_expecting(type, value)
{
	return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'Expecting ' + type, _Json_wrap(value)));
}


// EQUALITY

function _Json_equality(x, y)
{
	if (x === y)
	{
		return true;
	}

	if (x.$ !== y.$)
	{
		return false;
	}

	switch (x.$)
	{
		case 0:
		case 1:
			return x.a === y.a;

		case 2:
			return x.b === y.b;

		case 5:
			return x.c === y.c;

		case 3:
		case 4:
		case 8:
			return _Json_equality(x.b, y.b);

		case 6:
			return x.d === y.d && _Json_equality(x.b, y.b);

		case 7:
			return x.e === y.e && _Json_equality(x.b, y.b);

		case 9:
			return x.f === y.f && _Json_listEquality(x.g, y.g);

		case 10:
			return x.h === y.h && _Json_equality(x.b, y.b);

		case 11:
			return _Json_listEquality(x.g, y.g);
	}
}

function _Json_listEquality(aDecoders, bDecoders)
{
	var len = aDecoders.length;
	if (len !== bDecoders.length)
	{
		return false;
	}
	for (var i = 0; i < len; i++)
	{
		if (!_Json_equality(aDecoders[i], bDecoders[i]))
		{
			return false;
		}
	}
	return true;
}


// ENCODE

var _Json_encode = F2(function(indentLevel, value)
{
	return JSON.stringify(_Json_unwrap(value), null, indentLevel) + '';
});

function _Json_wrap_UNUSED(value) { return { $: 0, a: value }; }
function _Json_unwrap_UNUSED(value) { return value.a; }

function _Json_wrap(value) { return value; }
function _Json_unwrap(value) { return value; }

function _Json_emptyArray() { return []; }
function _Json_emptyObject() { return {}; }

var _Json_addField = F3(function(key, value, object)
{
	object[key] = _Json_unwrap(value);
	return object;
});

function _Json_addEntry(func)
{
	return F2(function(entry, array)
	{
		array.push(_Json_unwrap(func(entry)));
		return array;
	});
}

var _Json_encodeNull = _Json_wrap(null);



// TASKS

function _Scheduler_succeed(value)
{
	return {
		$: 0,
		a: value
	};
}

function _Scheduler_fail(error)
{
	return {
		$: 1,
		a: error
	};
}

function _Scheduler_binding(callback)
{
	return {
		$: 2,
		b: callback,
		c: null
	};
}

var _Scheduler_andThen = F2(function(callback, task)
{
	return {
		$: 3,
		b: callback,
		d: task
	};
});

var _Scheduler_onError = F2(function(callback, task)
{
	return {
		$: 4,
		b: callback,
		d: task
	};
});

function _Scheduler_receive(callback)
{
	return {
		$: 5,
		b: callback
	};
}


// PROCESSES

var _Scheduler_guid = 0;

function _Scheduler_rawSpawn(task)
{
	var proc = {
		$: 0,
		e: _Scheduler_guid++,
		f: task,
		g: null,
		h: []
	};

	_Scheduler_enqueue(proc);

	return proc;
}

function _Scheduler_spawn(task)
{
	return _Scheduler_binding(function(callback) {
		callback(_Scheduler_succeed(_Scheduler_rawSpawn(task)));
	});
}

function _Scheduler_rawSend(proc, msg)
{
	proc.h.push(msg);
	_Scheduler_enqueue(proc);
}

var _Scheduler_send = F2(function(proc, msg)
{
	return _Scheduler_binding(function(callback) {
		_Scheduler_rawSend(proc, msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});

function _Scheduler_kill(proc)
{
	return _Scheduler_binding(function(callback) {
		var task = proc.f;
		if (task.$ === 2 && task.c)
		{
			task.c();
		}

		proc.f = null;

		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
}


/* STEP PROCESSES

type alias Process =
  { $ : tag
  , id : unique_id
  , root : Task
  , stack : null | { $: SUCCEED | FAIL, a: callback, b: stack }
  , mailbox : [msg]
  }

*/


var _Scheduler_working = false;
var _Scheduler_queue = [];


function _Scheduler_enqueue(proc)
{
	_Scheduler_queue.push(proc);
	if (_Scheduler_working)
	{
		return;
	}
	_Scheduler_working = true;
	while (proc = _Scheduler_queue.shift())
	{
		_Scheduler_step(proc);
	}
	_Scheduler_working = false;
}


function _Scheduler_step(proc)
{
	while (proc.f)
	{
		var rootTag = proc.f.$;
		if (rootTag === 0 || rootTag === 1)
		{
			while (proc.g && proc.g.$ !== rootTag)
			{
				proc.g = proc.g.i;
			}
			if (!proc.g)
			{
				return;
			}
			proc.f = proc.g.b(proc.f.a);
			proc.g = proc.g.i;
		}
		else if (rootTag === 2)
		{
			proc.f.c = proc.f.b(function(newRoot) {
				proc.f = newRoot;
				_Scheduler_enqueue(proc);
			});
			return;
		}
		else if (rootTag === 5)
		{
			if (proc.h.length === 0)
			{
				return;
			}
			proc.f = proc.f.b(proc.h.shift());
		}
		else // if (rootTag === 3 || rootTag === 4)
		{
			proc.g = {
				$: rootTag === 3 ? 0 : 1,
				b: proc.f.b,
				i: proc.g
			};
			proc.f = proc.f.d;
		}
	}
}



function _Process_sleep(time)
{
	return _Scheduler_binding(function(callback) {
		var id = setTimeout(function() {
			callback(_Scheduler_succeed(_Utils_Tuple0));
		}, time);

		return function() { clearTimeout(id); };
	});
}




// PROGRAMS


var _Platform_worker = F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.cU,
		impl.dk,
		impl.df,
		function() { return function() {} }
	);
});



// INITIALIZE A PROGRAM


function _Platform_initialize(flagDecoder, args, init, update, subscriptions, stepperBuilder)
{
	var result = A2(_Json_run, flagDecoder, _Json_wrap(args ? args['flags'] : undefined));
	$elm$core$Result$isOk(result) || _Debug_crash(2 /**_UNUSED/, _Json_errorToString(result.a) /**/);
	var managers = {};
	var initPair = init(result.a);
	var model = initPair.a;
	var stepper = stepperBuilder(sendToApp, model);
	var ports = _Platform_setupEffects(managers, sendToApp);

	function sendToApp(msg, viewMetadata)
	{
		var pair = A2(update, msg, model);
		stepper(model = pair.a, viewMetadata);
		_Platform_enqueueEffects(managers, pair.b, subscriptions(model));
	}

	_Platform_enqueueEffects(managers, initPair.b, subscriptions(model));

	return ports ? { ports: ports } : {};
}



// TRACK PRELOADS
//
// This is used by code in elm/browser and elm/http
// to register any HTTP requests that are triggered by init.
//


var _Platform_preload;


function _Platform_registerPreload(url)
{
	_Platform_preload.add(url);
}



// EFFECT MANAGERS


var _Platform_effectManagers = {};


function _Platform_setupEffects(managers, sendToApp)
{
	var ports;

	// setup all necessary effect managers
	for (var key in _Platform_effectManagers)
	{
		var manager = _Platform_effectManagers[key];

		if (manager.a)
		{
			ports = ports || {};
			ports[key] = manager.a(key, sendToApp);
		}

		managers[key] = _Platform_instantiateManager(manager, sendToApp);
	}

	return ports;
}


function _Platform_createManager(init, onEffects, onSelfMsg, cmdMap, subMap)
{
	return {
		b: init,
		c: onEffects,
		d: onSelfMsg,
		e: cmdMap,
		f: subMap
	};
}


function _Platform_instantiateManager(info, sendToApp)
{
	var router = {
		g: sendToApp,
		h: undefined
	};

	var onEffects = info.c;
	var onSelfMsg = info.d;
	var cmdMap = info.e;
	var subMap = info.f;

	function loop(state)
	{
		return A2(_Scheduler_andThen, loop, _Scheduler_receive(function(msg)
		{
			var value = msg.a;

			if (msg.$ === 0)
			{
				return A3(onSelfMsg, router, value, state);
			}

			return cmdMap && subMap
				? A4(onEffects, router, value.i, value.j, state)
				: A3(onEffects, router, cmdMap ? value.i : value.j, state);
		}));
	}

	return router.h = _Scheduler_rawSpawn(A2(_Scheduler_andThen, loop, info.b));
}



// ROUTING


var _Platform_sendToApp = F2(function(router, msg)
{
	return _Scheduler_binding(function(callback)
	{
		router.g(msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


var _Platform_sendToSelf = F2(function(router, msg)
{
	return A2(_Scheduler_send, router.h, {
		$: 0,
		a: msg
	});
});



// BAGS


function _Platform_leaf(home)
{
	return function(value)
	{
		return {
			$: 1,
			k: home,
			l: value
		};
	};
}


function _Platform_batch(list)
{
	return {
		$: 2,
		m: list
	};
}


var _Platform_map = F2(function(tagger, bag)
{
	return {
		$: 3,
		n: tagger,
		o: bag
	}
});



// PIPE BAGS INTO EFFECT MANAGERS
//
// Effects must be queued!
//
// Say your init contains a synchronous command, like Time.now or Time.here
//
//   - This will produce a batch of effects (FX_1)
//   - The synchronous task triggers the subsequent `update` call
//   - This will produce a batch of effects (FX_2)
//
// If we just start dispatching FX_2, subscriptions from FX_2 can be processed
// before subscriptions from FX_1. No good! Earlier versions of this code had
// this problem, leading to these reports:
//
//   https://github.com/elm/core/issues/980
//   https://github.com/elm/core/pull/981
//   https://github.com/elm/compiler/issues/1776
//
// The queue is necessary to avoid ordering issues for synchronous commands.


// Why use true/false here? Why not just check the length of the queue?
// The goal is to detect "are we currently dispatching effects?" If we
// are, we need to bail and let the ongoing while loop handle things.
//
// Now say the queue has 1 element. When we dequeue the final element,
// the queue will be empty, but we are still actively dispatching effects.
// So you could get queue jumping in a really tricky category of cases.
//
var _Platform_effectsQueue = [];
var _Platform_effectsActive = false;


function _Platform_enqueueEffects(managers, cmdBag, subBag)
{
	_Platform_effectsQueue.push({ p: managers, q: cmdBag, r: subBag });

	if (_Platform_effectsActive) return;

	_Platform_effectsActive = true;
	for (var fx; fx = _Platform_effectsQueue.shift(); )
	{
		_Platform_dispatchEffects(fx.p, fx.q, fx.r);
	}
	_Platform_effectsActive = false;
}


function _Platform_dispatchEffects(managers, cmdBag, subBag)
{
	var effectsDict = {};
	_Platform_gatherEffects(true, cmdBag, effectsDict, null);
	_Platform_gatherEffects(false, subBag, effectsDict, null);

	for (var home in managers)
	{
		_Scheduler_rawSend(managers[home], {
			$: 'fx',
			a: effectsDict[home] || { i: _List_Nil, j: _List_Nil }
		});
	}
}


function _Platform_gatherEffects(isCmd, bag, effectsDict, taggers)
{
	switch (bag.$)
	{
		case 1:
			var home = bag.k;
			var effect = _Platform_toEffect(isCmd, home, taggers, bag.l);
			effectsDict[home] = _Platform_insert(isCmd, effect, effectsDict[home]);
			return;

		case 2:
			for (var list = bag.m; list.b; list = list.b) // WHILE_CONS
			{
				_Platform_gatherEffects(isCmd, list.a, effectsDict, taggers);
			}
			return;

		case 3:
			_Platform_gatherEffects(isCmd, bag.o, effectsDict, {
				s: bag.n,
				t: taggers
			});
			return;
	}
}


function _Platform_toEffect(isCmd, home, taggers, value)
{
	function applyTaggers(x)
	{
		for (var temp = taggers; temp; temp = temp.t)
		{
			x = temp.s(x);
		}
		return x;
	}

	var map = isCmd
		? _Platform_effectManagers[home].e
		: _Platform_effectManagers[home].f;

	return A2(map, applyTaggers, value)
}


function _Platform_insert(isCmd, newEffect, effects)
{
	effects = effects || { i: _List_Nil, j: _List_Nil };

	isCmd
		? (effects.i = _List_Cons(newEffect, effects.i))
		: (effects.j = _List_Cons(newEffect, effects.j));

	return effects;
}



// PORTS


function _Platform_checkPortName(name)
{
	if (_Platform_effectManagers[name])
	{
		_Debug_crash(3, name)
	}
}



// OUTGOING PORTS


function _Platform_outgoingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		e: _Platform_outgoingPortMap,
		u: converter,
		a: _Platform_setupOutgoingPort
	};
	return _Platform_leaf(name);
}


var _Platform_outgoingPortMap = F2(function(tagger, value) { return value; });


function _Platform_setupOutgoingPort(name)
{
	var subs = [];
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Process_sleep(0);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, cmdList, state)
	{
		for ( ; cmdList.b; cmdList = cmdList.b) // WHILE_CONS
		{
			// grab a separate reference to subs in case unsubscribe is called
			var currentSubs = subs;
			var value = _Json_unwrap(converter(cmdList.a));
			for (var i = 0; i < currentSubs.length; i++)
			{
				currentSubs[i](value);
			}
		}
		return init;
	});

	// PUBLIC API

	function subscribe(callback)
	{
		subs.push(callback);
	}

	function unsubscribe(callback)
	{
		// copy subs into a new array in case unsubscribe is called within a
		// subscribed callback
		subs = subs.slice();
		var index = subs.indexOf(callback);
		if (index >= 0)
		{
			subs.splice(index, 1);
		}
	}

	return {
		subscribe: subscribe,
		unsubscribe: unsubscribe
	};
}



// INCOMING PORTS


function _Platform_incomingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		f: _Platform_incomingPortMap,
		u: converter,
		a: _Platform_setupIncomingPort
	};
	return _Platform_leaf(name);
}


var _Platform_incomingPortMap = F2(function(tagger, finalTagger)
{
	return function(value)
	{
		return tagger(finalTagger(value));
	};
});


function _Platform_setupIncomingPort(name, sendToApp)
{
	var subs = _List_Nil;
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Scheduler_succeed(null);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, subList, state)
	{
		subs = subList;
		return init;
	});

	// PUBLIC API

	function send(incomingValue)
	{
		var result = A2(_Json_run, converter, _Json_wrap(incomingValue));

		$elm$core$Result$isOk(result) || _Debug_crash(4, name, result.a);

		var value = result.a;
		for (var temp = subs; temp.b; temp = temp.b) // WHILE_CONS
		{
			sendToApp(temp.a(value));
		}
	}

	return { send: send };
}



// EXPORT ELM MODULES
//
// Have DEBUG and PROD versions so that we can (1) give nicer errors in
// debug mode and (2) not pay for the bits needed for that in prod mode.
//


function _Platform_export(exports)
{
	scope['Elm']
		? _Platform_mergeExportsProd(scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsProd(obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6)
				: _Platform_mergeExportsProd(obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}


function _Platform_export_UNUSED(exports)
{
	scope['Elm']
		? _Platform_mergeExportsDebug('Elm', scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsDebug(moduleName, obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6, moduleName)
				: _Platform_mergeExportsDebug(moduleName + '.' + name, obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}




// HELPERS


var _VirtualDom_divertHrefToApp;

var _VirtualDom_doc = typeof document !== 'undefined' ? document : {};


function _VirtualDom_appendChild(parent, child)
{
	parent.appendChild(child);
}

var _VirtualDom_init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	/**/
	var node = args['node'];
	//*/
	/**_UNUSED/
	var node = args && args['node'] ? args['node'] : _Debug_crash(0);
	//*/

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});



// TEXT


function _VirtualDom_text(string)
{
	return {
		$: 0,
		a: string
	};
}



// NODE


var _VirtualDom_nodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 1,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_node = _VirtualDom_nodeNS(undefined);



// KEYED NODE


var _VirtualDom_keyedNodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 2,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_keyedNode = _VirtualDom_keyedNodeNS(undefined);



// CUSTOM


function _VirtualDom_custom(factList, model, render, diff)
{
	return {
		$: 3,
		d: _VirtualDom_organizeFacts(factList),
		g: model,
		h: render,
		i: diff
	};
}



// MAP


var _VirtualDom_map = F2(function(tagger, node)
{
	return {
		$: 4,
		j: tagger,
		k: node,
		b: 1 + (node.b || 0)
	};
});



// LAZY


function _VirtualDom_thunk(refs, thunk)
{
	return {
		$: 5,
		l: refs,
		m: thunk,
		k: undefined
	};
}

var _VirtualDom_lazy = F2(function(func, a)
{
	return _VirtualDom_thunk([func, a], function() {
		return func(a);
	});
});

var _VirtualDom_lazy2 = F3(function(func, a, b)
{
	return _VirtualDom_thunk([func, a, b], function() {
		return A2(func, a, b);
	});
});

var _VirtualDom_lazy3 = F4(function(func, a, b, c)
{
	return _VirtualDom_thunk([func, a, b, c], function() {
		return A3(func, a, b, c);
	});
});

var _VirtualDom_lazy4 = F5(function(func, a, b, c, d)
{
	return _VirtualDom_thunk([func, a, b, c, d], function() {
		return A4(func, a, b, c, d);
	});
});

var _VirtualDom_lazy5 = F6(function(func, a, b, c, d, e)
{
	return _VirtualDom_thunk([func, a, b, c, d, e], function() {
		return A5(func, a, b, c, d, e);
	});
});

var _VirtualDom_lazy6 = F7(function(func, a, b, c, d, e, f)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f], function() {
		return A6(func, a, b, c, d, e, f);
	});
});

var _VirtualDom_lazy7 = F8(function(func, a, b, c, d, e, f, g)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g], function() {
		return A7(func, a, b, c, d, e, f, g);
	});
});

var _VirtualDom_lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});



// FACTS


var _VirtualDom_on = F2(function(key, handler)
{
	return {
		$: 'a0',
		n: key,
		o: handler
	};
});
var _VirtualDom_style = F2(function(key, value)
{
	return {
		$: 'a1',
		n: key,
		o: value
	};
});
var _VirtualDom_property = F2(function(key, value)
{
	return {
		$: 'a2',
		n: key,
		o: value
	};
});
var _VirtualDom_attribute = F2(function(key, value)
{
	return {
		$: 'a3',
		n: key,
		o: value
	};
});
var _VirtualDom_attributeNS = F3(function(namespace, key, value)
{
	return {
		$: 'a4',
		n: key,
		o: { f: namespace, o: value }
	};
});



// XSS ATTACK VECTOR CHECKS
//
// For some reason, tabs can appear in href protocols and it still works.
// So '\tjava\tSCRIPT:alert("!!!")' and 'javascript:alert("!!!")' are the same
// in practice. That is why _VirtualDom_RE_js and _VirtualDom_RE_js_html look
// so freaky.
//
// Pulling the regular expressions out to the top level gives a slight speed
// boost in small benchmarks (4-10%) but hoisting values to reduce allocation
// can be unpredictable in large programs where JIT may have a harder time with
// functions are not fully self-contained. The benefit is more that the js and
// js_html ones are so weird that I prefer to see them near each other.


var _VirtualDom_RE_script = /^script$/i;
var _VirtualDom_RE_on_formAction = /^(on|formAction$)/i;
var _VirtualDom_RE_js = /^\s*j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i;
var _VirtualDom_RE_js_html = /^\s*(j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:|d\s*a\s*t\s*a\s*:\s*t\s*e\s*x\s*t\s*\/\s*h\s*t\s*m\s*l\s*(,|;))/i;


function _VirtualDom_noScript(tag)
{
	return _VirtualDom_RE_script.test(tag) ? 'p' : tag;
}

function _VirtualDom_noOnOrFormAction(key)
{
	return _VirtualDom_RE_on_formAction.test(key) ? 'data-' + key : key;
}

function _VirtualDom_noInnerHtmlOrFormAction(key)
{
	return key == 'innerHTML' || key == 'formAction' ? 'data-' + key : key;
}

function _VirtualDom_noJavaScriptUri(value)
{
	return _VirtualDom_RE_js.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlUri(value)
{
	return _VirtualDom_RE_js_html.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlJson(value)
{
	return (typeof _Json_unwrap(value) === 'string' && _VirtualDom_RE_js_html.test(_Json_unwrap(value)))
		? _Json_wrap(
			/**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		) : value;
}



// MAP FACTS


var _VirtualDom_mapAttribute = F2(function(func, attr)
{
	return (attr.$ === 'a0')
		? A2(_VirtualDom_on, attr.n, _VirtualDom_mapHandler(func, attr.o))
		: attr;
});

function _VirtualDom_mapHandler(func, handler)
{
	var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

	// 0 = Normal
	// 1 = MayStopPropagation
	// 2 = MayPreventDefault
	// 3 = Custom

	return {
		$: handler.$,
		a:
			!tag
				? A2($elm$json$Json$Decode$map, func, handler.a)
				:
			A3($elm$json$Json$Decode$map2,
				tag < 3
					? _VirtualDom_mapEventTuple
					: _VirtualDom_mapEventRecord,
				$elm$json$Json$Decode$succeed(func),
				handler.a
			)
	};
}

var _VirtualDom_mapEventTuple = F2(function(func, tuple)
{
	return _Utils_Tuple2(func(tuple.a), tuple.b);
});

var _VirtualDom_mapEventRecord = F2(function(func, record)
{
	return {
		ay: func(record.ay),
		bH: record.bH,
		bA: record.bA
	}
});



// ORGANIZE FACTS


function _VirtualDom_organizeFacts(factList)
{
	for (var facts = {}; factList.b; factList = factList.b) // WHILE_CONS
	{
		var entry = factList.a;

		var tag = entry.$;
		var key = entry.n;
		var value = entry.o;

		if (tag === 'a2')
		{
			(key === 'className')
				? _VirtualDom_addClass(facts, key, _Json_unwrap(value))
				: facts[key] = _Json_unwrap(value);

			continue;
		}

		var subFacts = facts[tag] || (facts[tag] = {});
		(tag === 'a3' && key === 'class')
			? _VirtualDom_addClass(subFacts, key, value)
			: subFacts[key] = value;
	}

	return facts;
}

function _VirtualDom_addClass(object, key, newClass)
{
	var classes = object[key];
	object[key] = classes ? classes + ' ' + newClass : newClass;
}



// RENDER


function _VirtualDom_render(vNode, eventNode)
{
	var tag = vNode.$;

	if (tag === 5)
	{
		return _VirtualDom_render(vNode.k || (vNode.k = vNode.m()), eventNode);
	}

	if (tag === 0)
	{
		return _VirtualDom_doc.createTextNode(vNode.a);
	}

	if (tag === 4)
	{
		var subNode = vNode.k;
		var tagger = vNode.j;

		while (subNode.$ === 4)
		{
			typeof tagger !== 'object'
				? tagger = [tagger, subNode.j]
				: tagger.push(subNode.j);

			subNode = subNode.k;
		}

		var subEventRoot = { j: tagger, p: eventNode };
		var domNode = _VirtualDom_render(subNode, subEventRoot);
		domNode.elm_event_node_ref = subEventRoot;
		return domNode;
	}

	if (tag === 3)
	{
		var domNode = vNode.h(vNode.g);
		_VirtualDom_applyFacts(domNode, eventNode, vNode.d);
		return domNode;
	}

	// at this point `tag` must be 1 or 2

	var domNode = vNode.f
		? _VirtualDom_doc.createElementNS(vNode.f, vNode.c)
		: _VirtualDom_doc.createElement(vNode.c);

	if (_VirtualDom_divertHrefToApp && vNode.c == 'a')
	{
		domNode.addEventListener('click', _VirtualDom_divertHrefToApp(domNode));
	}

	_VirtualDom_applyFacts(domNode, eventNode, vNode.d);

	for (var kids = vNode.e, i = 0; i < kids.length; i++)
	{
		_VirtualDom_appendChild(domNode, _VirtualDom_render(tag === 1 ? kids[i] : kids[i].b, eventNode));
	}

	return domNode;
}



// APPLY FACTS


function _VirtualDom_applyFacts(domNode, eventNode, facts)
{
	for (var key in facts)
	{
		var value = facts[key];

		key === 'a1'
			? _VirtualDom_applyStyles(domNode, value)
			:
		key === 'a0'
			? _VirtualDom_applyEvents(domNode, eventNode, value)
			:
		key === 'a3'
			? _VirtualDom_applyAttrs(domNode, value)
			:
		key === 'a4'
			? _VirtualDom_applyAttrsNS(domNode, value)
			:
		((key !== 'value' && key !== 'checked') || domNode[key] !== value) && (domNode[key] = value);
	}
}



// APPLY STYLES


function _VirtualDom_applyStyles(domNode, styles)
{
	var domNodeStyle = domNode.style;

	for (var key in styles)
	{
		domNodeStyle[key] = styles[key];
	}
}



// APPLY ATTRS


function _VirtualDom_applyAttrs(domNode, attrs)
{
	for (var key in attrs)
	{
		var value = attrs[key];
		typeof value !== 'undefined'
			? domNode.setAttribute(key, value)
			: domNode.removeAttribute(key);
	}
}



// APPLY NAMESPACED ATTRS


function _VirtualDom_applyAttrsNS(domNode, nsAttrs)
{
	for (var key in nsAttrs)
	{
		var pair = nsAttrs[key];
		var namespace = pair.f;
		var value = pair.o;

		typeof value !== 'undefined'
			? domNode.setAttributeNS(namespace, key, value)
			: domNode.removeAttributeNS(namespace, key);
	}
}



// APPLY EVENTS


function _VirtualDom_applyEvents(domNode, eventNode, events)
{
	var allCallbacks = domNode.elmFs || (domNode.elmFs = {});

	for (var key in events)
	{
		var newHandler = events[key];
		var oldCallback = allCallbacks[key];

		if (!newHandler)
		{
			domNode.removeEventListener(key, oldCallback);
			allCallbacks[key] = undefined;
			continue;
		}

		if (oldCallback)
		{
			var oldHandler = oldCallback.q;
			if (oldHandler.$ === newHandler.$)
			{
				oldCallback.q = newHandler;
				continue;
			}
			domNode.removeEventListener(key, oldCallback);
		}

		oldCallback = _VirtualDom_makeCallback(eventNode, newHandler);
		domNode.addEventListener(key, oldCallback,
			_VirtualDom_passiveSupported
			&& { passive: $elm$virtual_dom$VirtualDom$toHandlerInt(newHandler) < 2 }
		);
		allCallbacks[key] = oldCallback;
	}
}



// PASSIVE EVENTS


var _VirtualDom_passiveSupported;

try
{
	window.addEventListener('t', null, Object.defineProperty({}, 'passive', {
		get: function() { _VirtualDom_passiveSupported = true; }
	}));
}
catch(e) {}



// EVENT HANDLERS


function _VirtualDom_makeCallback(eventNode, initialHandler)
{
	function callback(event)
	{
		var handler = callback.q;
		var result = _Json_runHelp(handler.a, event);

		if (!$elm$core$Result$isOk(result))
		{
			return;
		}

		var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

		// 0 = Normal
		// 1 = MayStopPropagation
		// 2 = MayPreventDefault
		// 3 = Custom

		var value = result.a;
		var message = !tag ? value : tag < 3 ? value.a : value.ay;
		var stopPropagation = tag == 1 ? value.b : tag == 3 && value.bH;
		var currentEventNode = (
			stopPropagation && event.stopPropagation(),
			(tag == 2 ? value.b : tag == 3 && value.bA) && event.preventDefault(),
			eventNode
		);
		var tagger;
		var i;
		while (tagger = currentEventNode.j)
		{
			if (typeof tagger == 'function')
			{
				message = tagger(message);
			}
			else
			{
				for (var i = tagger.length; i--; )
				{
					message = tagger[i](message);
				}
			}
			currentEventNode = currentEventNode.p;
		}
		currentEventNode(message, stopPropagation); // stopPropagation implies isSync
	}

	callback.q = initialHandler;

	return callback;
}

function _VirtualDom_equalEvents(x, y)
{
	return x.$ == y.$ && _Json_equality(x.a, y.a);
}



// DIFF


// TODO: Should we do patches like in iOS?
//
// type Patch
//   = At Int Patch
//   | Batch (List Patch)
//   | Change ...
//
// How could it not be better?
//
function _VirtualDom_diff(x, y)
{
	var patches = [];
	_VirtualDom_diffHelp(x, y, patches, 0);
	return patches;
}


function _VirtualDom_pushPatch(patches, type, index, data)
{
	var patch = {
		$: type,
		r: index,
		s: data,
		t: undefined,
		u: undefined
	};
	patches.push(patch);
	return patch;
}


function _VirtualDom_diffHelp(x, y, patches, index)
{
	if (x === y)
	{
		return;
	}

	var xType = x.$;
	var yType = y.$;

	// Bail if you run into different types of nodes. Implies that the
	// structure has changed significantly and it's not worth a diff.
	if (xType !== yType)
	{
		if (xType === 1 && yType === 2)
		{
			y = _VirtualDom_dekey(y);
			yType = 1;
		}
		else
		{
			_VirtualDom_pushPatch(patches, 0, index, y);
			return;
		}
	}

	// Now we know that both nodes are the same $.
	switch (yType)
	{
		case 5:
			var xRefs = x.l;
			var yRefs = y.l;
			var i = xRefs.length;
			var same = i === yRefs.length;
			while (same && i--)
			{
				same = xRefs[i] === yRefs[i];
			}
			if (same)
			{
				y.k = x.k;
				return;
			}
			y.k = y.m();
			var subPatches = [];
			_VirtualDom_diffHelp(x.k, y.k, subPatches, 0);
			subPatches.length > 0 && _VirtualDom_pushPatch(patches, 1, index, subPatches);
			return;

		case 4:
			// gather nested taggers
			var xTaggers = x.j;
			var yTaggers = y.j;
			var nesting = false;

			var xSubNode = x.k;
			while (xSubNode.$ === 4)
			{
				nesting = true;

				typeof xTaggers !== 'object'
					? xTaggers = [xTaggers, xSubNode.j]
					: xTaggers.push(xSubNode.j);

				xSubNode = xSubNode.k;
			}

			var ySubNode = y.k;
			while (ySubNode.$ === 4)
			{
				nesting = true;

				typeof yTaggers !== 'object'
					? yTaggers = [yTaggers, ySubNode.j]
					: yTaggers.push(ySubNode.j);

				ySubNode = ySubNode.k;
			}

			// Just bail if different numbers of taggers. This implies the
			// structure of the virtual DOM has changed.
			if (nesting && xTaggers.length !== yTaggers.length)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			// check if taggers are "the same"
			if (nesting ? !_VirtualDom_pairwiseRefEqual(xTaggers, yTaggers) : xTaggers !== yTaggers)
			{
				_VirtualDom_pushPatch(patches, 2, index, yTaggers);
			}

			// diff everything below the taggers
			_VirtualDom_diffHelp(xSubNode, ySubNode, patches, index + 1);
			return;

		case 0:
			if (x.a !== y.a)
			{
				_VirtualDom_pushPatch(patches, 3, index, y.a);
			}
			return;

		case 1:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKids);
			return;

		case 2:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKeyedKids);
			return;

		case 3:
			if (x.h !== y.h)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
			factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

			var patch = y.i(x.g, y.g);
			patch && _VirtualDom_pushPatch(patches, 5, index, patch);

			return;
	}
}

// assumes the incoming arrays are the same length
function _VirtualDom_pairwiseRefEqual(as, bs)
{
	for (var i = 0; i < as.length; i++)
	{
		if (as[i] !== bs[i])
		{
			return false;
		}
	}

	return true;
}

function _VirtualDom_diffNodes(x, y, patches, index, diffKids)
{
	// Bail if obvious indicators have changed. Implies more serious
	// structural changes such that it's not worth it to diff.
	if (x.c !== y.c || x.f !== y.f)
	{
		_VirtualDom_pushPatch(patches, 0, index, y);
		return;
	}

	var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
	factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

	diffKids(x, y, patches, index);
}



// DIFF FACTS


// TODO Instead of creating a new diff object, it's possible to just test if
// there *is* a diff. During the actual patch, do the diff again and make the
// modifications directly. This way, there's no new allocations. Worth it?
function _VirtualDom_diffFacts(x, y, category)
{
	var diff;

	// look for changes and removals
	for (var xKey in x)
	{
		if (xKey === 'a1' || xKey === 'a0' || xKey === 'a3' || xKey === 'a4')
		{
			var subDiff = _VirtualDom_diffFacts(x[xKey], y[xKey] || {}, xKey);
			if (subDiff)
			{
				diff = diff || {};
				diff[xKey] = subDiff;
			}
			continue;
		}

		// remove if not in the new facts
		if (!(xKey in y))
		{
			diff = diff || {};
			diff[xKey] =
				!category
					? (typeof x[xKey] === 'string' ? '' : null)
					:
				(category === 'a1')
					? ''
					:
				(category === 'a0' || category === 'a3')
					? undefined
					:
				{ f: x[xKey].f, o: undefined };

			continue;
		}

		var xValue = x[xKey];
		var yValue = y[xKey];

		// reference equal, so don't worry about it
		if (xValue === yValue && xKey !== 'value' && xKey !== 'checked'
			|| category === 'a0' && _VirtualDom_equalEvents(xValue, yValue))
		{
			continue;
		}

		diff = diff || {};
		diff[xKey] = yValue;
	}

	// add new stuff
	for (var yKey in y)
	{
		if (!(yKey in x))
		{
			diff = diff || {};
			diff[yKey] = y[yKey];
		}
	}

	return diff;
}



// DIFF KIDS


function _VirtualDom_diffKids(xParent, yParent, patches, index)
{
	var xKids = xParent.e;
	var yKids = yParent.e;

	var xLen = xKids.length;
	var yLen = yKids.length;

	// FIGURE OUT IF THERE ARE INSERTS OR REMOVALS

	if (xLen > yLen)
	{
		_VirtualDom_pushPatch(patches, 6, index, {
			v: yLen,
			i: xLen - yLen
		});
	}
	else if (xLen < yLen)
	{
		_VirtualDom_pushPatch(patches, 7, index, {
			v: xLen,
			e: yKids
		});
	}

	// PAIRWISE DIFF EVERYTHING ELSE

	for (var minLen = xLen < yLen ? xLen : yLen, i = 0; i < minLen; i++)
	{
		var xKid = xKids[i];
		_VirtualDom_diffHelp(xKid, yKids[i], patches, ++index);
		index += xKid.b || 0;
	}
}



// KEYED DIFF


function _VirtualDom_diffKeyedKids(xParent, yParent, patches, rootIndex)
{
	var localPatches = [];

	var changes = {}; // Dict String Entry
	var inserts = []; // Array { index : Int, entry : Entry }
	// type Entry = { tag : String, vnode : VNode, index : Int, data : _ }

	var xKids = xParent.e;
	var yKids = yParent.e;
	var xLen = xKids.length;
	var yLen = yKids.length;
	var xIndex = 0;
	var yIndex = 0;

	var index = rootIndex;

	while (xIndex < xLen && yIndex < yLen)
	{
		var x = xKids[xIndex];
		var y = yKids[yIndex];

		var xKey = x.a;
		var yKey = y.a;
		var xNode = x.b;
		var yNode = y.b;

		var newMatch = undefined;
		var oldMatch = undefined;

		// check if keys match

		if (xKey === yKey)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNode, localPatches, index);
			index += xNode.b || 0;

			xIndex++;
			yIndex++;
			continue;
		}

		// look ahead 1 to detect insertions and removals.

		var xNext = xKids[xIndex + 1];
		var yNext = yKids[yIndex + 1];

		if (xNext)
		{
			var xNextKey = xNext.a;
			var xNextNode = xNext.b;
			oldMatch = yKey === xNextKey;
		}

		if (yNext)
		{
			var yNextKey = yNext.a;
			var yNextNode = yNext.b;
			newMatch = xKey === yNextKey;
		}


		// swap x and y
		if (newMatch && oldMatch)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			_VirtualDom_insertNode(changes, localPatches, xKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNextNode, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		// insert y
		if (newMatch)
		{
			index++;
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			index += xNode.b || 0;

			xIndex += 1;
			yIndex += 2;
			continue;
		}

		// remove x
		if (oldMatch)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 1;
			continue;
		}

		// remove x, insert y
		if (xNext && xNextKey === yNextKey)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNextNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		break;
	}

	// eat up any remaining nodes with removeNode and insertNode

	while (xIndex < xLen)
	{
		index++;
		var x = xKids[xIndex];
		var xNode = x.b;
		_VirtualDom_removeNode(changes, localPatches, x.a, xNode, index);
		index += xNode.b || 0;
		xIndex++;
	}

	while (yIndex < yLen)
	{
		var endInserts = endInserts || [];
		var y = yKids[yIndex];
		_VirtualDom_insertNode(changes, localPatches, y.a, y.b, undefined, endInserts);
		yIndex++;
	}

	if (localPatches.length > 0 || inserts.length > 0 || endInserts)
	{
		_VirtualDom_pushPatch(patches, 8, rootIndex, {
			w: localPatches,
			x: inserts,
			y: endInserts
		});
	}
}



// CHANGES FROM KEYED DIFF


var _VirtualDom_POSTFIX = '_elmW6BL';


function _VirtualDom_insertNode(changes, localPatches, key, vnode, yIndex, inserts)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		entry = {
			c: 0,
			z: vnode,
			r: yIndex,
			s: undefined
		};

		inserts.push({ r: yIndex, A: entry });
		changes[key] = entry;

		return;
	}

	// this key was removed earlier, a match!
	if (entry.c === 1)
	{
		inserts.push({ r: yIndex, A: entry });

		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(entry.z, vnode, subPatches, entry.r);
		entry.r = yIndex;
		entry.s.s = {
			w: subPatches,
			A: entry
		};

		return;
	}

	// this key has already been inserted or moved, a duplicate!
	_VirtualDom_insertNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, yIndex, inserts);
}


function _VirtualDom_removeNode(changes, localPatches, key, vnode, index)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		var patch = _VirtualDom_pushPatch(localPatches, 9, index, undefined);

		changes[key] = {
			c: 1,
			z: vnode,
			r: index,
			s: patch
		};

		return;
	}

	// this key was inserted earlier, a match!
	if (entry.c === 0)
	{
		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(vnode, entry.z, subPatches, index);

		_VirtualDom_pushPatch(localPatches, 9, index, {
			w: subPatches,
			A: entry
		});

		return;
	}

	// this key has already been removed or moved, a duplicate!
	_VirtualDom_removeNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, index);
}



// ADD DOM NODES
//
// Each DOM node has an "index" assigned in order of traversal. It is important
// to minimize our crawl over the actual DOM, so these indexes (along with the
// descendantsCount of virtual nodes) let us skip touching entire subtrees of
// the DOM if we know there are no patches there.


function _VirtualDom_addDomNodes(domNode, vNode, patches, eventNode)
{
	_VirtualDom_addDomNodesHelp(domNode, vNode, patches, 0, 0, vNode.b, eventNode);
}


// assumes `patches` is non-empty and indexes increase monotonically.
function _VirtualDom_addDomNodesHelp(domNode, vNode, patches, i, low, high, eventNode)
{
	var patch = patches[i];
	var index = patch.r;

	while (index === low)
	{
		var patchType = patch.$;

		if (patchType === 1)
		{
			_VirtualDom_addDomNodes(domNode, vNode.k, patch.s, eventNode);
		}
		else if (patchType === 8)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var subPatches = patch.s.w;
			if (subPatches.length > 0)
			{
				_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
			}
		}
		else if (patchType === 9)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var data = patch.s;
			if (data)
			{
				data.A.s = domNode;
				var subPatches = data.w;
				if (subPatches.length > 0)
				{
					_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
				}
			}
		}
		else
		{
			patch.t = domNode;
			patch.u = eventNode;
		}

		i++;

		if (!(patch = patches[i]) || (index = patch.r) > high)
		{
			return i;
		}
	}

	var tag = vNode.$;

	if (tag === 4)
	{
		var subNode = vNode.k;

		while (subNode.$ === 4)
		{
			subNode = subNode.k;
		}

		return _VirtualDom_addDomNodesHelp(domNode, subNode, patches, i, low + 1, high, domNode.elm_event_node_ref);
	}

	// tag must be 1 or 2 at this point

	var vKids = vNode.e;
	var childNodes = domNode.childNodes;
	for (var j = 0; j < vKids.length; j++)
	{
		low++;
		var vKid = tag === 1 ? vKids[j] : vKids[j].b;
		var nextLow = low + (vKid.b || 0);
		if (low <= index && index <= nextLow)
		{
			i = _VirtualDom_addDomNodesHelp(childNodes[j], vKid, patches, i, low, nextLow, eventNode);
			if (!(patch = patches[i]) || (index = patch.r) > high)
			{
				return i;
			}
		}
		low = nextLow;
	}
	return i;
}



// APPLY PATCHES


function _VirtualDom_applyPatches(rootDomNode, oldVirtualNode, patches, eventNode)
{
	if (patches.length === 0)
	{
		return rootDomNode;
	}

	_VirtualDom_addDomNodes(rootDomNode, oldVirtualNode, patches, eventNode);
	return _VirtualDom_applyPatchesHelp(rootDomNode, patches);
}

function _VirtualDom_applyPatchesHelp(rootDomNode, patches)
{
	for (var i = 0; i < patches.length; i++)
	{
		var patch = patches[i];
		var localDomNode = patch.t
		var newNode = _VirtualDom_applyPatch(localDomNode, patch);
		if (localDomNode === rootDomNode)
		{
			rootDomNode = newNode;
		}
	}
	return rootDomNode;
}

function _VirtualDom_applyPatch(domNode, patch)
{
	switch (patch.$)
	{
		case 0:
			return _VirtualDom_applyPatchRedraw(domNode, patch.s, patch.u);

		case 4:
			_VirtualDom_applyFacts(domNode, patch.u, patch.s);
			return domNode;

		case 3:
			domNode.replaceData(0, domNode.length, patch.s);
			return domNode;

		case 1:
			return _VirtualDom_applyPatchesHelp(domNode, patch.s);

		case 2:
			if (domNode.elm_event_node_ref)
			{
				domNode.elm_event_node_ref.j = patch.s;
			}
			else
			{
				domNode.elm_event_node_ref = { j: patch.s, p: patch.u };
			}
			return domNode;

		case 6:
			var data = patch.s;
			for (var i = 0; i < data.i; i++)
			{
				domNode.removeChild(domNode.childNodes[data.v]);
			}
			return domNode;

		case 7:
			var data = patch.s;
			var kids = data.e;
			var i = data.v;
			var theEnd = domNode.childNodes[i];
			for (; i < kids.length; i++)
			{
				domNode.insertBefore(_VirtualDom_render(kids[i], patch.u), theEnd);
			}
			return domNode;

		case 9:
			var data = patch.s;
			if (!data)
			{
				domNode.parentNode.removeChild(domNode);
				return domNode;
			}
			var entry = data.A;
			if (typeof entry.r !== 'undefined')
			{
				domNode.parentNode.removeChild(domNode);
			}
			entry.s = _VirtualDom_applyPatchesHelp(domNode, data.w);
			return domNode;

		case 8:
			return _VirtualDom_applyPatchReorder(domNode, patch);

		case 5:
			return patch.s(domNode);

		default:
			_Debug_crash(10); // 'Ran into an unknown patch!'
	}
}


function _VirtualDom_applyPatchRedraw(domNode, vNode, eventNode)
{
	var parentNode = domNode.parentNode;
	var newNode = _VirtualDom_render(vNode, eventNode);

	if (!newNode.elm_event_node_ref)
	{
		newNode.elm_event_node_ref = domNode.elm_event_node_ref;
	}

	if (parentNode && newNode !== domNode)
	{
		parentNode.replaceChild(newNode, domNode);
	}
	return newNode;
}


function _VirtualDom_applyPatchReorder(domNode, patch)
{
	var data = patch.s;

	// remove end inserts
	var frag = _VirtualDom_applyPatchReorderEndInsertsHelp(data.y, patch);

	// removals
	domNode = _VirtualDom_applyPatchesHelp(domNode, data.w);

	// inserts
	var inserts = data.x;
	for (var i = 0; i < inserts.length; i++)
	{
		var insert = inserts[i];
		var entry = insert.A;
		var node = entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u);
		domNode.insertBefore(node, domNode.childNodes[insert.r]);
	}

	// add end inserts
	if (frag)
	{
		_VirtualDom_appendChild(domNode, frag);
	}

	return domNode;
}


function _VirtualDom_applyPatchReorderEndInsertsHelp(endInserts, patch)
{
	if (!endInserts)
	{
		return;
	}

	var frag = _VirtualDom_doc.createDocumentFragment();
	for (var i = 0; i < endInserts.length; i++)
	{
		var insert = endInserts[i];
		var entry = insert.A;
		_VirtualDom_appendChild(frag, entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u)
		);
	}
	return frag;
}


function _VirtualDom_virtualize(node)
{
	// TEXT NODES

	if (node.nodeType === 3)
	{
		return _VirtualDom_text(node.textContent);
	}


	// WEIRD NODES

	if (node.nodeType !== 1)
	{
		return _VirtualDom_text('');
	}


	// ELEMENT NODES

	var attrList = _List_Nil;
	var attrs = node.attributes;
	for (var i = attrs.length; i--; )
	{
		var attr = attrs[i];
		var name = attr.name;
		var value = attr.value;
		attrList = _List_Cons( A2(_VirtualDom_attribute, name, value), attrList );
	}

	var tag = node.tagName.toLowerCase();
	var kidList = _List_Nil;
	var kids = node.childNodes;

	for (var i = kids.length; i--; )
	{
		kidList = _List_Cons(_VirtualDom_virtualize(kids[i]), kidList);
	}
	return A3(_VirtualDom_node, tag, attrList, kidList);
}

function _VirtualDom_dekey(keyedNode)
{
	var keyedKids = keyedNode.e;
	var len = keyedKids.length;
	var kids = new Array(len);
	for (var i = 0; i < len; i++)
	{
		kids[i] = keyedKids[i].b;
	}

	return {
		$: 1,
		c: keyedNode.c,
		d: keyedNode.d,
		e: kids,
		f: keyedNode.f,
		b: keyedNode.b
	};
}




// ELEMENT


var _Debugger_element;

var _Browser_element = _Debugger_element || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.cU,
		impl.dk,
		impl.df,
		function(sendToApp, initialModel) {
			var view = impl.dl;
			/**/
			var domNode = args['node'];
			//*/
			/**_UNUSED/
			var domNode = args && args['node'] ? args['node'] : _Debug_crash(0);
			//*/
			var currNode = _VirtualDom_virtualize(domNode);

			return _Browser_makeAnimator(initialModel, function(model)
			{
				var nextNode = view(model);
				var patches = _VirtualDom_diff(currNode, nextNode);
				domNode = _VirtualDom_applyPatches(domNode, currNode, patches, sendToApp);
				currNode = nextNode;
			});
		}
	);
});



// DOCUMENT


var _Debugger_document;

var _Browser_document = _Debugger_document || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.cU,
		impl.dk,
		impl.df,
		function(sendToApp, initialModel) {
			var divertHrefToApp = impl.bD && impl.bD(sendToApp)
			var view = impl.dl;
			var title = _VirtualDom_doc.title;
			var bodyNode = _VirtualDom_doc.body;
			var currNode = _VirtualDom_virtualize(bodyNode);
			return _Browser_makeAnimator(initialModel, function(model)
			{
				_VirtualDom_divertHrefToApp = divertHrefToApp;
				var doc = view(model);
				var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.cC);
				var patches = _VirtualDom_diff(currNode, nextNode);
				bodyNode = _VirtualDom_applyPatches(bodyNode, currNode, patches, sendToApp);
				currNode = nextNode;
				_VirtualDom_divertHrefToApp = 0;
				(title !== doc.di) && (_VirtualDom_doc.title = title = doc.di);
			});
		}
	);
});



// ANIMATION


var _Browser_cancelAnimationFrame =
	typeof cancelAnimationFrame !== 'undefined'
		? cancelAnimationFrame
		: function(id) { clearTimeout(id); };

var _Browser_requestAnimationFrame =
	typeof requestAnimationFrame !== 'undefined'
		? requestAnimationFrame
		: function(callback) { return setTimeout(callback, 1000 / 60); };


function _Browser_makeAnimator(model, draw)
{
	draw(model);

	var state = 0;

	function updateIfNeeded()
	{
		state = state === 1
			? 0
			: ( _Browser_requestAnimationFrame(updateIfNeeded), draw(model), 1 );
	}

	return function(nextModel, isSync)
	{
		model = nextModel;

		isSync
			? ( draw(model),
				state === 2 && (state = 1)
				)
			: ( state === 0 && _Browser_requestAnimationFrame(updateIfNeeded),
				state = 2
				);
	};
}



// APPLICATION


function _Browser_application(impl)
{
	var onUrlChange = impl.c6;
	var onUrlRequest = impl.c7;
	var key = function() { key.a(onUrlChange(_Browser_getUrl())); };

	return _Browser_document({
		bD: function(sendToApp)
		{
			key.a = sendToApp;
			_Browser_window.addEventListener('popstate', key);
			_Browser_window.navigator.userAgent.indexOf('Trident') < 0 || _Browser_window.addEventListener('hashchange', key);

			return F2(function(domNode, event)
			{
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
					var curr = _Browser_getUrl();
					var next = $elm$url$Url$fromString(href).a;
					sendToApp(onUrlRequest(
						(next
							&& curr.cf === next.cf
							&& curr.b0 === next.b0
							&& curr.cc.a === next.cc.a
						)
							? $elm$browser$Browser$Internal(next)
							: $elm$browser$Browser$External(href)
					));
				}
			});
		},
		cU: function(flags)
		{
			return A3(impl.cU, flags, _Browser_getUrl(), key);
		},
		dl: impl.dl,
		dk: impl.dk,
		df: impl.df
	});
}

function _Browser_getUrl()
{
	return $elm$url$Url$fromString(_VirtualDom_doc.location.href).a || _Debug_crash(1);
}

var _Browser_go = F2(function(key, n)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		n && history.go(n);
		key();
	}));
});

var _Browser_pushUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.pushState({}, '', url);
		key();
	}));
});

var _Browser_replaceUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.replaceState({}, '', url);
		key();
	}));
});



// GLOBAL EVENTS


var _Browser_fakeNode = { addEventListener: function() {}, removeEventListener: function() {} };
var _Browser_doc = typeof document !== 'undefined' ? document : _Browser_fakeNode;
var _Browser_window = typeof window !== 'undefined' ? window : _Browser_fakeNode;

var _Browser_on = F3(function(node, eventName, sendToSelf)
{
	return _Scheduler_spawn(_Scheduler_binding(function(callback)
	{
		function handler(event)	{ _Scheduler_rawSpawn(sendToSelf(event)); }
		node.addEventListener(eventName, handler, _VirtualDom_passiveSupported && { passive: true });
		return function() { node.removeEventListener(eventName, handler); };
	}));
});

var _Browser_decodeEvent = F2(function(decoder, event)
{
	var result = _Json_runHelp(decoder, event);
	return $elm$core$Result$isOk(result) ? $elm$core$Maybe$Just(result.a) : $elm$core$Maybe$Nothing;
});



// PAGE VISIBILITY


function _Browser_visibilityInfo()
{
	return (typeof _VirtualDom_doc.hidden !== 'undefined')
		? { cR: 'hidden', cF: 'visibilitychange' }
		:
	(typeof _VirtualDom_doc.mozHidden !== 'undefined')
		? { cR: 'mozHidden', cF: 'mozvisibilitychange' }
		:
	(typeof _VirtualDom_doc.msHidden !== 'undefined')
		? { cR: 'msHidden', cF: 'msvisibilitychange' }
		:
	(typeof _VirtualDom_doc.webkitHidden !== 'undefined')
		? { cR: 'webkitHidden', cF: 'webkitvisibilitychange' }
		: { cR: 'hidden', cF: 'visibilitychange' };
}



// ANIMATION FRAMES


function _Browser_rAF()
{
	return _Scheduler_binding(function(callback)
	{
		var id = _Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(Date.now()));
		});

		return function() {
			_Browser_cancelAnimationFrame(id);
		};
	});
}


function _Browser_now()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(Date.now()));
	});
}



// DOM STUFF


function _Browser_withNode(id, doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			var node = document.getElementById(id);
			callback(node
				? _Scheduler_succeed(doStuff(node))
				: _Scheduler_fail($elm$browser$Browser$Dom$NotFound(id))
			);
		});
	});
}


function _Browser_withWindow(doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(doStuff()));
		});
	});
}


// FOCUS and BLUR


var _Browser_call = F2(function(functionName, id)
{
	return _Browser_withNode(id, function(node) {
		node[functionName]();
		return _Utils_Tuple0;
	});
});



// WINDOW VIEWPORT


function _Browser_getViewport()
{
	return {
		cj: _Browser_getScene(),
		ct: {
			cv: _Browser_window.pageXOffset,
			cw: _Browser_window.pageYOffset,
			bK: _Browser_doc.documentElement.clientWidth,
			b_: _Browser_doc.documentElement.clientHeight
		}
	};
}

function _Browser_getScene()
{
	var body = _Browser_doc.body;
	var elem = _Browser_doc.documentElement;
	return {
		bK: Math.max(body.scrollWidth, body.offsetWidth, elem.scrollWidth, elem.offsetWidth, elem.clientWidth),
		b_: Math.max(body.scrollHeight, body.offsetHeight, elem.scrollHeight, elem.offsetHeight, elem.clientHeight)
	};
}

var _Browser_setViewport = F2(function(x, y)
{
	return _Browser_withWindow(function()
	{
		_Browser_window.scroll(x, y);
		return _Utils_Tuple0;
	});
});



// ELEMENT VIEWPORT


function _Browser_getViewportOf(id)
{
	return _Browser_withNode(id, function(node)
	{
		return {
			cj: {
				bK: node.scrollWidth,
				b_: node.scrollHeight
			},
			ct: {
				cv: node.scrollLeft,
				cw: node.scrollTop,
				bK: node.clientWidth,
				b_: node.clientHeight
			}
		};
	});
}


var _Browser_setViewportOf = F3(function(id, x, y)
{
	return _Browser_withNode(id, function(node)
	{
		node.scrollLeft = x;
		node.scrollTop = y;
		return _Utils_Tuple0;
	});
});



// ELEMENT


function _Browser_getElement(id)
{
	return _Browser_withNode(id, function(node)
	{
		var rect = node.getBoundingClientRect();
		var x = _Browser_window.pageXOffset;
		var y = _Browser_window.pageYOffset;
		return {
			cj: _Browser_getScene(),
			ct: {
				cv: x,
				cw: y,
				bK: _Browser_doc.documentElement.clientWidth,
				b_: _Browser_doc.documentElement.clientHeight
			},
			cL: {
				cv: x + rect.left,
				cw: y + rect.top,
				bK: rect.width,
				b_: rect.height
			}
		};
	});
}



// LOAD and RELOAD


function _Browser_reload(skipCache)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		_VirtualDom_doc.location.reload(skipCache);
	}));
}

function _Browser_load(url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		try
		{
			_Browser_window.location = url;
		}
		catch(err)
		{
			// Only Firefox can throw a NS_ERROR_MALFORMED_URI exception here.
			// Other browsers reload the page, so let's be consistent about that.
			_VirtualDom_doc.location.reload(false);
		}
	}));
}



var _Bitwise_and = F2(function(a, b)
{
	return a & b;
});

var _Bitwise_or = F2(function(a, b)
{
	return a | b;
});

var _Bitwise_xor = F2(function(a, b)
{
	return a ^ b;
});

function _Bitwise_complement(a)
{
	return ~a;
};

var _Bitwise_shiftLeftBy = F2(function(offset, a)
{
	return a << offset;
});

var _Bitwise_shiftRightBy = F2(function(offset, a)
{
	return a >> offset;
});

var _Bitwise_shiftRightZfBy = F2(function(offset, a)
{
	return a >>> offset;
});
var $author$project$Main$LinkClicked = function (a) {
	return {$: 24, a: a};
};
var $author$project$Main$UrlChanged = function (a) {
	return {$: 23, a: a};
};
var $elm$core$List$cons = _List_cons;
var $elm$core$Elm$JsArray$foldr = _JsArray_foldr;
var $elm$core$Array$foldr = F3(
	function (func, baseCase, _v0) {
		var tree = _v0.c;
		var tail = _v0.d;
		var helper = F2(
			function (node, acc) {
				if (!node.$) {
					var subTree = node.a;
					return A3($elm$core$Elm$JsArray$foldr, helper, acc, subTree);
				} else {
					var values = node.a;
					return A3($elm$core$Elm$JsArray$foldr, func, acc, values);
				}
			});
		return A3(
			$elm$core$Elm$JsArray$foldr,
			helper,
			A3($elm$core$Elm$JsArray$foldr, func, baseCase, tail),
			tree);
	});
var $elm$core$Array$toList = function (array) {
	return A3($elm$core$Array$foldr, $elm$core$List$cons, _List_Nil, array);
};
var $elm$core$Dict$foldr = F3(
	function (func, acc, t) {
		foldr:
		while (true) {
			if (t.$ === -2) {
				return acc;
			} else {
				var key = t.b;
				var value = t.c;
				var left = t.d;
				var right = t.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldr, func, acc, right)),
					$temp$t = left;
				func = $temp$func;
				acc = $temp$acc;
				t = $temp$t;
				continue foldr;
			}
		}
	});
var $elm$core$Dict$toList = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, list) {
				return A2(
					$elm$core$List$cons,
					_Utils_Tuple2(key, value),
					list);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Dict$keys = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, keyList) {
				return A2($elm$core$List$cons, key, keyList);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Set$toList = function (_v0) {
	var dict = _v0;
	return $elm$core$Dict$keys(dict);
};
var $elm$core$Basics$EQ = 1;
var $elm$core$Basics$GT = 2;
var $elm$core$Basics$LT = 0;
var $elm$core$Result$Err = function (a) {
	return {$: 1, a: a};
};
var $elm$json$Json$Decode$Failure = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $elm$json$Json$Decode$Field = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$json$Json$Decode$Index = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $elm$core$Result$Ok = function (a) {
	return {$: 0, a: a};
};
var $elm$json$Json$Decode$OneOf = function (a) {
	return {$: 2, a: a};
};
var $elm$core$Basics$False = 1;
var $elm$core$Basics$add = _Basics_add;
var $elm$core$Maybe$Just = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Maybe$Nothing = {$: 1};
var $elm$core$String$all = _String_all;
var $elm$core$Basics$and = _Basics_and;
var $elm$core$Basics$append = _Utils_append;
var $elm$json$Json$Encode$encode = _Json_encode;
var $elm$core$String$fromInt = _String_fromNumber;
var $elm$core$String$join = F2(
	function (sep, chunks) {
		return A2(
			_String_join,
			sep,
			_List_toArray(chunks));
	});
var $elm$core$String$split = F2(
	function (sep, string) {
		return _List_fromArray(
			A2(_String_split, sep, string));
	});
var $elm$json$Json$Decode$indent = function (str) {
	return A2(
		$elm$core$String$join,
		'\u000A    ',
		A2($elm$core$String$split, '\u000A', str));
};
var $elm$core$List$foldl = F3(
	function (func, acc, list) {
		foldl:
		while (true) {
			if (!list.b) {
				return acc;
			} else {
				var x = list.a;
				var xs = list.b;
				var $temp$func = func,
					$temp$acc = A2(func, x, acc),
					$temp$list = xs;
				func = $temp$func;
				acc = $temp$acc;
				list = $temp$list;
				continue foldl;
			}
		}
	});
var $elm$core$List$length = function (xs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, i) {
				return i + 1;
			}),
		0,
		xs);
};
var $elm$core$List$map2 = _List_map2;
var $elm$core$Basics$le = _Utils_le;
var $elm$core$Basics$sub = _Basics_sub;
var $elm$core$List$rangeHelp = F3(
	function (lo, hi, list) {
		rangeHelp:
		while (true) {
			if (_Utils_cmp(lo, hi) < 1) {
				var $temp$lo = lo,
					$temp$hi = hi - 1,
					$temp$list = A2($elm$core$List$cons, hi, list);
				lo = $temp$lo;
				hi = $temp$hi;
				list = $temp$list;
				continue rangeHelp;
			} else {
				return list;
			}
		}
	});
var $elm$core$List$range = F2(
	function (lo, hi) {
		return A3($elm$core$List$rangeHelp, lo, hi, _List_Nil);
	});
var $elm$core$List$indexedMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$map2,
			f,
			A2(
				$elm$core$List$range,
				0,
				$elm$core$List$length(xs) - 1),
			xs);
	});
var $elm$core$Char$toCode = _Char_toCode;
var $elm$core$Char$isLower = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (97 <= code) && (code <= 122);
};
var $elm$core$Char$isUpper = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 90) && (65 <= code);
};
var $elm$core$Basics$or = _Basics_or;
var $elm$core$Char$isAlpha = function (_char) {
	return $elm$core$Char$isLower(_char) || $elm$core$Char$isUpper(_char);
};
var $elm$core$Char$isDigit = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 57) && (48 <= code);
};
var $elm$core$Char$isAlphaNum = function (_char) {
	return $elm$core$Char$isLower(_char) || ($elm$core$Char$isUpper(_char) || $elm$core$Char$isDigit(_char));
};
var $elm$core$List$reverse = function (list) {
	return A3($elm$core$List$foldl, $elm$core$List$cons, _List_Nil, list);
};
var $elm$core$String$uncons = _String_uncons;
var $elm$json$Json$Decode$errorOneOf = F2(
	function (i, error) {
		return '\u000A\u000A(' + ($elm$core$String$fromInt(i + 1) + (') ' + $elm$json$Json$Decode$indent(
			$elm$json$Json$Decode$errorToString(error))));
	});
var $elm$json$Json$Decode$errorToString = function (error) {
	return A2($elm$json$Json$Decode$errorToStringHelp, error, _List_Nil);
};
var $elm$json$Json$Decode$errorToStringHelp = F2(
	function (error, context) {
		errorToStringHelp:
		while (true) {
			switch (error.$) {
				case 0:
					var f = error.a;
					var err = error.b;
					var isSimple = function () {
						var _v1 = $elm$core$String$uncons(f);
						if (_v1.$ === 1) {
							return false;
						} else {
							var _v2 = _v1.a;
							var _char = _v2.a;
							var rest = _v2.b;
							return $elm$core$Char$isAlpha(_char) && A2($elm$core$String$all, $elm$core$Char$isAlphaNum, rest);
						}
					}();
					var fieldName = isSimple ? ('.' + f) : ('[\u0027' + (f + '\u0027]'));
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, fieldName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 1:
					var i = error.a;
					var err = error.b;
					var indexName = '[' + ($elm$core$String$fromInt(i) + ']');
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, indexName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 2:
					var errors = error.a;
					if (!errors.b) {
						return 'Ran into a Json.Decode.oneOf with no possibilities' + function () {
							if (!context.b) {
								return '!';
							} else {
								return ' at json' + A2(
									$elm$core$String$join,
									'',
									$elm$core$List$reverse(context));
							}
						}();
					} else {
						if (!errors.b.b) {
							var err = errors.a;
							var $temp$error = err,
								$temp$context = context;
							error = $temp$error;
							context = $temp$context;
							continue errorToStringHelp;
						} else {
							var starter = function () {
								if (!context.b) {
									return 'Json.Decode.oneOf';
								} else {
									return 'The Json.Decode.oneOf at json' + A2(
										$elm$core$String$join,
										'',
										$elm$core$List$reverse(context));
								}
							}();
							var introduction = starter + (' failed in the following ' + ($elm$core$String$fromInt(
								$elm$core$List$length(errors)) + ' ways:'));
							return A2(
								$elm$core$String$join,
								'\u000A\u000A',
								A2(
									$elm$core$List$cons,
									introduction,
									A2($elm$core$List$indexedMap, $elm$json$Json$Decode$errorOneOf, errors)));
						}
					}
				default:
					var msg = error.a;
					var json = error.b;
					var introduction = function () {
						if (!context.b) {
							return 'Problem with the given value:\u000A\u000A';
						} else {
							return 'Problem with the value at json' + (A2(
								$elm$core$String$join,
								'',
								$elm$core$List$reverse(context)) + ':\u000A\u000A    ');
						}
					}();
					return introduction + ($elm$json$Json$Decode$indent(
						A2($elm$json$Json$Encode$encode, 4, json)) + ('\u000A\u000A' + msg));
			}
		}
	});
var $elm$core$Array$branchFactor = 32;
var $elm$core$Array$Array_elm_builtin = F4(
	function (a, b, c, d) {
		return {$: 0, a: a, b: b, c: c, d: d};
	});
var $elm$core$Elm$JsArray$empty = _JsArray_empty;
var $elm$core$Basics$ceiling = _Basics_ceiling;
var $elm$core$Basics$fdiv = _Basics_fdiv;
var $elm$core$Basics$logBase = F2(
	function (base, number) {
		return _Basics_log(number) / _Basics_log(base);
	});
var $elm$core$Basics$toFloat = _Basics_toFloat;
var $elm$core$Array$shiftStep = $elm$core$Basics$ceiling(
	A2($elm$core$Basics$logBase, 2, $elm$core$Array$branchFactor));
var $elm$core$Array$empty = A4($elm$core$Array$Array_elm_builtin, 0, $elm$core$Array$shiftStep, $elm$core$Elm$JsArray$empty, $elm$core$Elm$JsArray$empty);
var $elm$core$Elm$JsArray$initialize = _JsArray_initialize;
var $elm$core$Array$Leaf = function (a) {
	return {$: 1, a: a};
};
var $elm$core$Basics$apL = F2(
	function (f, x) {
		return f(x);
	});
var $elm$core$Basics$apR = F2(
	function (x, f) {
		return f(x);
	});
var $elm$core$Basics$eq = _Utils_equal;
var $elm$core$Basics$floor = _Basics_floor;
var $elm$core$Elm$JsArray$length = _JsArray_length;
var $elm$core$Basics$gt = _Utils_gt;
var $elm$core$Basics$max = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) > 0) ? x : y;
	});
var $elm$core$Basics$mul = _Basics_mul;
var $elm$core$Array$SubTree = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Elm$JsArray$initializeFromList = _JsArray_initializeFromList;
var $elm$core$Array$compressNodes = F2(
	function (nodes, acc) {
		compressNodes:
		while (true) {
			var _v0 = A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodes);
			var node = _v0.a;
			var remainingNodes = _v0.b;
			var newAcc = A2(
				$elm$core$List$cons,
				$elm$core$Array$SubTree(node),
				acc);
			if (!remainingNodes.b) {
				return $elm$core$List$reverse(newAcc);
			} else {
				var $temp$nodes = remainingNodes,
					$temp$acc = newAcc;
				nodes = $temp$nodes;
				acc = $temp$acc;
				continue compressNodes;
			}
		}
	});
var $elm$core$Tuple$first = function (_v0) {
	var x = _v0.a;
	return x;
};
var $elm$core$Array$treeFromBuilder = F2(
	function (nodeList, nodeListSize) {
		treeFromBuilder:
		while (true) {
			var newNodeSize = $elm$core$Basics$ceiling(nodeListSize / $elm$core$Array$branchFactor);
			if (newNodeSize === 1) {
				return A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodeList).a;
			} else {
				var $temp$nodeList = A2($elm$core$Array$compressNodes, nodeList, _List_Nil),
					$temp$nodeListSize = newNodeSize;
				nodeList = $temp$nodeList;
				nodeListSize = $temp$nodeListSize;
				continue treeFromBuilder;
			}
		}
	});
var $elm$core$Array$builderToArray = F2(
	function (reverseNodeList, builder) {
		if (!builder.w) {
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.C),
				$elm$core$Array$shiftStep,
				$elm$core$Elm$JsArray$empty,
				builder.C);
		} else {
			var treeLen = builder.w * $elm$core$Array$branchFactor;
			var depth = $elm$core$Basics$floor(
				A2($elm$core$Basics$logBase, $elm$core$Array$branchFactor, treeLen - 1));
			var correctNodeList = reverseNodeList ? $elm$core$List$reverse(builder.E) : builder.E;
			var tree = A2($elm$core$Array$treeFromBuilder, correctNodeList, builder.w);
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.C) + treeLen,
				A2($elm$core$Basics$max, 5, depth * $elm$core$Array$shiftStep),
				tree,
				builder.C);
		}
	});
var $elm$core$Basics$idiv = _Basics_idiv;
var $elm$core$Basics$lt = _Utils_lt;
var $elm$core$Array$initializeHelp = F5(
	function (fn, fromIndex, len, nodeList, tail) {
		initializeHelp:
		while (true) {
			if (fromIndex < 0) {
				return A2(
					$elm$core$Array$builderToArray,
					false,
					{E: nodeList, w: (len / $elm$core$Array$branchFactor) | 0, C: tail});
			} else {
				var leaf = $elm$core$Array$Leaf(
					A3($elm$core$Elm$JsArray$initialize, $elm$core$Array$branchFactor, fromIndex, fn));
				var $temp$fn = fn,
					$temp$fromIndex = fromIndex - $elm$core$Array$branchFactor,
					$temp$len = len,
					$temp$nodeList = A2($elm$core$List$cons, leaf, nodeList),
					$temp$tail = tail;
				fn = $temp$fn;
				fromIndex = $temp$fromIndex;
				len = $temp$len;
				nodeList = $temp$nodeList;
				tail = $temp$tail;
				continue initializeHelp;
			}
		}
	});
var $elm$core$Basics$remainderBy = _Basics_remainderBy;
var $elm$core$Array$initialize = F2(
	function (len, fn) {
		if (len <= 0) {
			return $elm$core$Array$empty;
		} else {
			var tailLen = len % $elm$core$Array$branchFactor;
			var tail = A3($elm$core$Elm$JsArray$initialize, tailLen, len - tailLen, fn);
			var initialFromIndex = (len - tailLen) - $elm$core$Array$branchFactor;
			return A5($elm$core$Array$initializeHelp, fn, initialFromIndex, len, _List_Nil, tail);
		}
	});
var $elm$core$Basics$True = 0;
var $elm$core$Result$isOk = function (result) {
	if (!result.$) {
		return true;
	} else {
		return false;
	}
};
var $elm$json$Json$Decode$andThen = _Json_andThen;
var $elm$json$Json$Decode$map = _Json_map1;
var $elm$json$Json$Decode$map2 = _Json_map2;
var $elm$json$Json$Decode$succeed = _Json_succeed;
var $elm$virtual_dom$VirtualDom$toHandlerInt = function (handler) {
	switch (handler.$) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		default:
			return 3;
	}
};
var $elm$browser$Browser$External = function (a) {
	return {$: 1, a: a};
};
var $elm$browser$Browser$Internal = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Basics$identity = function (x) {
	return x;
};
var $elm$browser$Browser$Dom$NotFound = $elm$core$Basics$identity;
var $elm$url$Url$Http = 0;
var $elm$url$Url$Https = 1;
var $elm$url$Url$Url = F6(
	function (protocol, host, port_, path, query, fragment) {
		return {bW: fragment, b0: host, ca: path, cc: port_, cf: protocol, a9: query};
	});
var $elm$core$String$contains = _String_contains;
var $elm$core$String$length = _String_length;
var $elm$core$String$slice = _String_slice;
var $elm$core$String$dropLeft = F2(
	function (n, string) {
		return (n < 1) ? string : A3(
			$elm$core$String$slice,
			n,
			$elm$core$String$length(string),
			string);
	});
var $elm$core$String$indexes = _String_indexes;
var $elm$core$String$isEmpty = function (string) {
	return string === '';
};
var $elm$core$String$left = F2(
	function (n, string) {
		return (n < 1) ? '' : A3($elm$core$String$slice, 0, n, string);
	});
var $elm$core$String$toInt = _String_toInt;
var $elm$url$Url$chompBeforePath = F5(
	function (protocol, path, params, frag, str) {
		if ($elm$core$String$isEmpty(str) || A2($elm$core$String$contains, '@', str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, ':', str);
			if (!_v0.b) {
				return $elm$core$Maybe$Just(
					A6($elm$url$Url$Url, protocol, str, $elm$core$Maybe$Nothing, path, params, frag));
			} else {
				if (!_v0.b.b) {
					var i = _v0.a;
					var _v1 = $elm$core$String$toInt(
						A2($elm$core$String$dropLeft, i + 1, str));
					if (_v1.$ === 1) {
						return $elm$core$Maybe$Nothing;
					} else {
						var port_ = _v1;
						return $elm$core$Maybe$Just(
							A6(
								$elm$url$Url$Url,
								protocol,
								A2($elm$core$String$left, i, str),
								port_,
								path,
								params,
								frag));
					}
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}
		}
	});
var $elm$url$Url$chompBeforeQuery = F4(
	function (protocol, params, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '/', str);
			if (!_v0.b) {
				return A5($elm$url$Url$chompBeforePath, protocol, '/', params, frag, str);
			} else {
				var i = _v0.a;
				return A5(
					$elm$url$Url$chompBeforePath,
					protocol,
					A2($elm$core$String$dropLeft, i, str),
					params,
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompBeforeFragment = F3(
	function (protocol, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '?', str);
			if (!_v0.b) {
				return A4($elm$url$Url$chompBeforeQuery, protocol, $elm$core$Maybe$Nothing, frag, str);
			} else {
				var i = _v0.a;
				return A4(
					$elm$url$Url$chompBeforeQuery,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompAfterProtocol = F2(
	function (protocol, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '#', str);
			if (!_v0.b) {
				return A3($elm$url$Url$chompBeforeFragment, protocol, $elm$core$Maybe$Nothing, str);
			} else {
				var i = _v0.a;
				return A3(
					$elm$url$Url$chompBeforeFragment,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$core$String$startsWith = _String_startsWith;
var $elm$url$Url$fromString = function (str) {
	return A2($elm$core$String$startsWith, 'http://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		0,
		A2($elm$core$String$dropLeft, 7, str)) : (A2($elm$core$String$startsWith, 'https://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		1,
		A2($elm$core$String$dropLeft, 8, str)) : $elm$core$Maybe$Nothing);
};
var $elm$core$Basics$never = function (_v0) {
	never:
	while (true) {
		var nvr = _v0;
		var $temp$_v0 = nvr;
		_v0 = $temp$_v0;
		continue never;
	}
};
var $elm$core$Task$Perform = $elm$core$Basics$identity;
var $elm$core$Task$succeed = _Scheduler_succeed;
var $elm$core$Task$init = $elm$core$Task$succeed(0);
var $elm$core$List$foldrHelper = F4(
	function (fn, acc, ctr, ls) {
		if (!ls.b) {
			return acc;
		} else {
			var a = ls.a;
			var r1 = ls.b;
			if (!r1.b) {
				return A2(fn, a, acc);
			} else {
				var b = r1.a;
				var r2 = r1.b;
				if (!r2.b) {
					return A2(
						fn,
						a,
						A2(fn, b, acc));
				} else {
					var c = r2.a;
					var r3 = r2.b;
					if (!r3.b) {
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(fn, c, acc)));
					} else {
						var d = r3.a;
						var r4 = r3.b;
						var res = (ctr > 500) ? A3(
							$elm$core$List$foldl,
							fn,
							acc,
							$elm$core$List$reverse(r4)) : A4($elm$core$List$foldrHelper, fn, acc, ctr + 1, r4);
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(
									fn,
									c,
									A2(fn, d, res))));
					}
				}
			}
		}
	});
var $elm$core$List$foldr = F3(
	function (fn, acc, ls) {
		return A4($elm$core$List$foldrHelper, fn, acc, 0, ls);
	});
var $elm$core$List$map = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, acc) {
					return A2(
						$elm$core$List$cons,
						f(x),
						acc);
				}),
			_List_Nil,
			xs);
	});
var $elm$core$Task$andThen = _Scheduler_andThen;
var $elm$core$Task$map = F2(
	function (func, taskA) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return $elm$core$Task$succeed(
					func(a));
			},
			taskA);
	});
var $elm$core$Task$map2 = F3(
	function (func, taskA, taskB) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return A2(
					$elm$core$Task$andThen,
					function (b) {
						return $elm$core$Task$succeed(
							A2(func, a, b));
					},
					taskB);
			},
			taskA);
	});
var $elm$core$Task$sequence = function (tasks) {
	return A3(
		$elm$core$List$foldr,
		$elm$core$Task$map2($elm$core$List$cons),
		$elm$core$Task$succeed(_List_Nil),
		tasks);
};
var $elm$core$Platform$sendToApp = _Platform_sendToApp;
var $elm$core$Task$spawnCmd = F2(
	function (router, _v0) {
		var task = _v0;
		return _Scheduler_spawn(
			A2(
				$elm$core$Task$andThen,
				$elm$core$Platform$sendToApp(router),
				task));
	});
var $elm$core$Task$onEffects = F3(
	function (router, commands, state) {
		return A2(
			$elm$core$Task$map,
			function (_v0) {
				return 0;
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Task$spawnCmd(router),
					commands)));
	});
var $elm$core$Task$onSelfMsg = F3(
	function (_v0, _v1, _v2) {
		return $elm$core$Task$succeed(0);
	});
var $elm$core$Task$cmdMap = F2(
	function (tagger, _v0) {
		var task = _v0;
		return A2($elm$core$Task$map, tagger, task);
	});
_Platform_effectManagers['Task'] = _Platform_createManager($elm$core$Task$init, $elm$core$Task$onEffects, $elm$core$Task$onSelfMsg, $elm$core$Task$cmdMap);
var $elm$core$Task$command = _Platform_leaf('Task');
var $elm$core$Task$perform = F2(
	function (toMessage, task) {
		return $elm$core$Task$command(
			A2($elm$core$Task$map, toMessage, task));
	});
var $elm$browser$Browser$application = _Browser_application;
var $elm$json$Json$Decode$field = _Json_decodeField;
var $author$project$Main$compactWidth = 1000;
var $author$project$Main$AllStrings = {$: 0};
var $author$project$Main$Ionian = {$: 3};
var $author$project$Main$defaultNeck = {O: $elm$core$Maybe$Nothing, d: 0, a: $author$project$Main$Ionian, z: $author$project$Main$AllStrings};
var $elm$core$List$drop = F2(
	function (n, list) {
		drop:
		while (true) {
			if (n <= 0) {
				return list;
			} else {
				if (!list.b) {
					return list;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs;
					n = $temp$n;
					list = $temp$list;
					continue drop;
				}
			}
		}
	});
var $elm$core$List$head = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(x);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Practice$Ballad = 2;
var $author$project$Practice$FromPreset = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Basics$composeR = F3(
	function (f, g, x) {
		return g(
			f(x));
	});
var $elm$core$Maybe$map = F2(
	function (f, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return $elm$core$Maybe$Just(
				f(value));
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $elm$core$Basics$modBy = _Basics_modBy;
var $elm$core$List$filter = F2(
	function (isGood, list) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, xs) {
					return isGood(x) ? A2($elm$core$List$cons, x, xs) : xs;
				}),
			_List_Nil,
			list);
	});
var $author$project$Practice$Preset = F3(
	function (id, name, bars) {
		return {g: bars, an: id, r: name};
	});
var $author$project$Practice$Q7 = 2;
var $author$project$Practice$Q7s9 = 9;
var $author$project$Practice$Q9 = 7;
var $author$project$Practice$QDim7 = 11;
var $author$project$Practice$QMaj = 0;
var $author$project$Practice$QMin = 1;
var $author$project$Practice$QMin7 = 3;
var $author$project$Practice$presets = function () {
	var sevenths = $elm$core$List$map(
		function (d) {
			return _Utils_Tuple2(d, 2);
		});
	return _List_fromArray(
		[
			A3(
			$author$project$Practice$Preset,
			'twelve',
			'12-bar blues',
			sevenths(
				_List_fromArray(
					[0, 0, 0, 0, 5, 5, 0, 0, 7, 5, 0, 7]))),
			A3(
			$author$project$Practice$Preset,
			'quick',
			'quick-change blues',
			sevenths(
				_List_fromArray(
					[0, 5, 0, 0, 5, 5, 0, 0, 7, 5, 0, 7]))),
			A3(
			$author$project$Practice$Preset,
			'soul',
			'soul blues',
			_List_fromArray(
				[
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(5, 2),
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(9, 3),
					_Utils_Tuple2(5, 2),
					_Utils_Tuple2(2, 3),
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(4, 3),
					_Utils_Tuple2(2, 3),
					_Utils_Tuple2(7, 2),
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(7, 2)
				])),
			A3(
			$author$project$Practice$Preset,
			'jazz',
			'jazz blues',
			_List_fromArray(
				[
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(5, 2),
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(5, 2),
					_Utils_Tuple2(6, 11),
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(9, 2),
					_Utils_Tuple2(2, 3),
					_Utils_Tuple2(7, 2),
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(7, 2)
				])),
			A3(
			$author$project$Practice$Preset,
			'slow',
			'slow blues',
			_List_fromArray(
				[
					_Utils_Tuple2(0, 7),
					_Utils_Tuple2(5, 7),
					_Utils_Tuple2(0, 7),
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(5, 7),
					_Utils_Tuple2(5, 7),
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(4, 3),
					_Utils_Tuple2(2, 3),
					_Utils_Tuple2(7, 7),
					_Utils_Tuple2(0, 2),
					_Utils_Tuple2(7, 9)
				])),
			A3(
			$author$project$Practice$Preset,
			'minor',
			'minor blues',
			_List_fromArray(
				[
					_Utils_Tuple2(0, 3),
					_Utils_Tuple2(0, 3),
					_Utils_Tuple2(0, 3),
					_Utils_Tuple2(0, 3),
					_Utils_Tuple2(5, 3),
					_Utils_Tuple2(5, 3),
					_Utils_Tuple2(0, 3),
					_Utils_Tuple2(0, 3),
					_Utils_Tuple2(8, 2),
					_Utils_Tuple2(7, 2),
					_Utils_Tuple2(0, 3),
					_Utils_Tuple2(7, 2)
				])),
			A3(
			$author$project$Practice$Preset,
			'rock',
			'blues rock',
			_List_fromArray(
				[
					_Utils_Tuple2(0, 0),
					_Utils_Tuple2(0, 0),
					_Utils_Tuple2(5, 0),
					_Utils_Tuple2(7, 0),
					_Utils_Tuple2(0, 0),
					_Utils_Tuple2(9, 1),
					_Utils_Tuple2(5, 0),
					_Utils_Tuple2(7, 0)
				])),
			A3(
			$author$project$Practice$Preset,
			'ballad',
			'pop ballad',
			_List_fromArray(
				[
					_Utils_Tuple2(0, 0),
					_Utils_Tuple2(9, 1),
					_Utils_Tuple2(7, 0),
					_Utils_Tuple2(5, 0)
				])),
			A3(
			$author$project$Practice$Preset,
			'eight',
			'8-bar blues',
			sevenths(
				_List_fromArray(
					[0, 7, 5, 5, 0, 7, 0, 0])))
		]);
}();
var $author$project$Practice$presetById = function (id) {
	return $elm$core$List$head(
		A2(
			$elm$core$List$filter,
			function (p) {
				return _Utils_eq(p.an, id);
			},
			$author$project$Practice$presets));
};
var $author$project$Practice$basicFor = function (f) {
	switch (f) {
		case 0:
			return 0;
		case 1:
			return 1;
		default:
			return 2;
	}
};
var $author$project$Practice$DimFam = 3;
var $author$project$Practice$DomFam = 2;
var $author$project$Practice$MajFam = 0;
var $author$project$Practice$MinFam = 1;
var $author$project$Practice$QualInfo = F6(
	function (id, label, name, basic, fam, tones) {
		return {aO: basic, au: fam, an: id, aT: label, r: name, cs: tones};
	});
var $author$project$Practice$qualInfo = function (q) {
	switch (q) {
		case 0:
			return A6(
				$author$project$Practice$QualInfo,
				'maj',
				'',
				'major',
				true,
				0,
				_List_fromArray(
					[0, 4, 7]));
		case 1:
			return A6(
				$author$project$Practice$QualInfo,
				'm',
				'm',
				'minor',
				true,
				1,
				_List_fromArray(
					[0, 3, 7]));
		case 2:
			return A6(
				$author$project$Practice$QualInfo,
				'7',
				'7',
				'seventh',
				true,
				2,
				_List_fromArray(
					[0, 4, 10]));
		case 3:
			return A6(
				$author$project$Practice$QualInfo,
				'm7',
				'm7',
				'minor seventh',
				false,
				1,
				_List_fromArray(
					[3, 10, 14]));
		case 4:
			return A6(
				$author$project$Practice$QualInfo,
				'maj7',
				'maj7',
				'major seventh',
				false,
				0,
				_List_fromArray(
					[4, 7, 11]));
		case 5:
			return A6(
				$author$project$Practice$QualInfo,
				'6',
				'6',
				'sixth',
				false,
				0,
				_List_fromArray(
					[4, 7, 9]));
		case 6:
			return A6(
				$author$project$Practice$QualInfo,
				'm6',
				'm6',
				'minor sixth',
				false,
				1,
				_List_fromArray(
					[3, 7, 9]));
		case 7:
			return A6(
				$author$project$Practice$QualInfo,
				'9',
				'9',
				'ninth',
				false,
				2,
				_List_fromArray(
					[4, 10, 14]));
		case 8:
			return A6(
				$author$project$Practice$QualInfo,
				'13',
				'13',
				'thirteenth',
				false,
				2,
				_List_fromArray(
					[4, 9, 10, 14]));
		case 9:
			return A6(
				$author$project$Practice$QualInfo,
				'7#9',
				'7♯9',
				'sharp nine',
				false,
				2,
				_List_fromArray(
					[4, 10, 15]));
		case 10:
			return A6(
				$author$project$Practice$QualInfo,
				'7b9',
				'7♭9',
				'flat nine',
				false,
				2,
				_List_fromArray(
					[4, 10, 13]));
		default:
			return A6(
				$author$project$Practice$QualInfo,
				'dim7',
				'°7',
				'diminished',
				false,
				3,
				_List_fromArray(
					[0, 3, 6, 9]));
	}
};
var $author$project$Practice$fam = function (q) {
	return $author$project$Practice$qualInfo(q).au;
};
var $author$project$Practice$simplify = F2(
	function (moreOpen, bars) {
		return moreOpen ? bars : A2(
			$elm$core$List$map,
			function (b) {
				return _Utils_update(
					b,
					{
						h: $author$project$Practice$basicFor(
							$author$project$Practice$fam(b.h))
					});
			},
			bars);
	});
var $elm$core$Maybe$withDefault = F2(
	function (_default, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return value;
		} else {
			return _default;
		}
	});
var $author$project$Practice$barsFromPreset = F3(
	function (moreOpen, id, key) {
		return A2(
			$author$project$Practice$simplify,
			moreOpen,
			A2(
				$elm$core$Maybe$withDefault,
				_List_Nil,
				A2(
					$elm$core$Maybe$map,
					A2(
						$elm$core$Basics$composeR,
						function ($) {
							return $.g;
						},
						$elm$core$List$map(
							function (_v0) {
								var d = _v0.a;
								var q = _v0.b;
								return {
									h: q,
									d: A2($elm$core$Basics$modBy, 12, key + d)
								};
							})),
					$author$project$Practice$presetById(id))));
	});
var $author$project$Practice$defaultMix = {ab: 90, a0: 80, a1: 75, a2: 55, a5: 90};
var $author$project$Practice$defaultPreset = 'ballad';
var $author$project$Practice$StyleInfo = F6(
	function (id, name, _short, bpm, feel, hint) {
		return {A: bpm, u: feel, b$: hint, an: id, r: name, ck: _short};
	});
var $author$project$Practice$styleInfo = function (s) {
	switch (s) {
		case 0:
			return A6($author$project$Practice$StyleInfo, 'shuffle', 'Old-school shuffle', 'Shuffle', 112, 80, 'Ride, boogie bass, electric piano');
		case 1:
			return A6($author$project$Practice$StyleInfo, 'modern', 'Modern blues rock', 'Modern', 100, 8, 'Straight eighths, hi-hat, strummed acoustic guitar');
		default:
			return A6($author$project$Practice$StyleInfo, 'ballad', 'Slow ballad', 'Ballad', 50, 100, 'Slow triplet feel, piano triplets over organ, no guitar');
	}
};
var $author$project$Practice$defaults = function (seed) {
	return {
		g: A3($author$project$Practice$barsFromPreset, false, $author$project$Practice$defaultPreset, 0),
		A: $author$project$Practice$styleInfo(2).A,
		aP: '',
		u: $author$project$Practice$styleInfo(2).u,
		av: $elm$core$Maybe$Nothing,
		bk: 0,
		ag: false,
		a6: false,
		aU: 0,
		ah: $author$project$Practice$defaultMix,
		D: false,
		az: $elm$core$Maybe$Nothing,
		_: false,
		bC: seed,
		Q: 0,
		N: $author$project$Practice$FromPreset($author$project$Practice$defaultPreset),
		F: 2
	};
};
var $author$project$Practice$Custom = {$: 1};
var $elm$core$List$any = F2(
	function (isOkay, list) {
		any:
		while (true) {
			if (!list.b) {
				return false;
			} else {
				var x = list.a;
				var xs = list.b;
				if (isOkay(x)) {
					return true;
				} else {
					var $temp$isOkay = isOkay,
						$temp$list = xs;
					isOkay = $temp$isOkay;
					list = $temp$list;
					continue any;
				}
			}
		}
	});
var $elm$core$Basics$composeL = F3(
	function (g, f, x) {
		return g(
			f(x));
	});
var $elm$core$Basics$not = _Basics_not;
var $elm$core$List$all = F2(
	function (isOkay, list) {
		return !A2(
			$elm$core$List$any,
			A2($elm$core$Basics$composeL, $elm$core$Basics$not, isOkay),
			list);
	});
var $elm$core$Maybe$andThen = F2(
	function (callback, maybeValue) {
		if (!maybeValue.$) {
			var value = maybeValue.a;
			return callback(value);
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Practice$Bass = 1;
var $author$project$Practice$Drums = 0;
var $author$project$Practice$Guitar = 3;
var $author$project$Practice$Keys = 2;
var $author$project$Practice$Master = 4;
var $author$project$Practice$channels = _List_fromArray(
	[
		_Utils_Tuple2(0, 'Drums'),
		_Utils_Tuple2(1, 'Bass'),
		_Utils_Tuple2(2, 'Keys'),
		_Utils_Tuple2(3, 'Guitar'),
		_Utils_Tuple2(4, 'Master')
	]);
var $elm$core$Basics$clamp = F3(
	function (low, high, number) {
		return (_Utils_cmp(number, low) < 0) ? low : ((_Utils_cmp(number, high) > 0) ? high : number);
	});
var $author$project$Practice$clampSelected = function (model) {
	return _Utils_update(
		model,
		{
			Q: A3(
				$elm$core$Basics$clamp,
				0,
				$elm$core$List$length(model.g) - 1,
				model.Q)
		});
};
var $elm$core$List$maybeCons = F3(
	function (f, mx, xs) {
		var _v0 = f(mx);
		if (!_v0.$) {
			var x = _v0.a;
			return A2($elm$core$List$cons, x, xs);
		} else {
			return xs;
		}
	});
var $elm$core$List$filterMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			$elm$core$List$maybeCons(f),
			_List_Nil,
			xs);
	});
var $elm$core$List$isEmpty = function (xs) {
	if (!xs.b) {
		return true;
	} else {
		return false;
	}
};
var $elm$core$Dict$RBEmpty_elm_builtin = {$: -2};
var $elm$core$Dict$empty = $elm$core$Dict$RBEmpty_elm_builtin;
var $elm$core$Dict$Black = 1;
var $elm$core$Dict$RBNode_elm_builtin = F5(
	function (a, b, c, d, e) {
		return {$: -1, a: a, b: b, c: c, d: d, e: e};
	});
var $elm$core$Dict$Red = 0;
var $elm$core$Dict$balance = F5(
	function (color, key, value, left, right) {
		if ((right.$ === -1) && (!right.a)) {
			var _v1 = right.a;
			var rK = right.b;
			var rV = right.c;
			var rLeft = right.d;
			var rRight = right.e;
			if ((left.$ === -1) && (!left.a)) {
				var _v3 = left.a;
				var lK = left.b;
				var lV = left.c;
				var lLeft = left.d;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					key,
					value,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					rK,
					rV,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, left, rLeft),
					rRight);
			}
		} else {
			if ((((left.$ === -1) && (!left.a)) && (left.d.$ === -1)) && (!left.d.a)) {
				var _v5 = left.a;
				var lK = left.b;
				var lV = left.c;
				var _v6 = left.d;
				var _v7 = _v6.a;
				var llK = _v6.b;
				var llV = _v6.c;
				var llLeft = _v6.d;
				var llRight = _v6.e;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					lK,
					lV,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, llK, llV, llLeft, llRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, key, value, lRight, right));
			} else {
				return A5($elm$core$Dict$RBNode_elm_builtin, color, key, value, left, right);
			}
		}
	});
var $elm$core$Basics$compare = _Utils_compare;
var $elm$core$Dict$insertHelp = F3(
	function (key, value, dict) {
		if (dict.$ === -2) {
			return A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, $elm$core$Dict$RBEmpty_elm_builtin, $elm$core$Dict$RBEmpty_elm_builtin);
		} else {
			var nColor = dict.a;
			var nKey = dict.b;
			var nValue = dict.c;
			var nLeft = dict.d;
			var nRight = dict.e;
			var _v1 = A2($elm$core$Basics$compare, key, nKey);
			switch (_v1) {
				case 0:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						A3($elm$core$Dict$insertHelp, key, value, nLeft),
						nRight);
				case 1:
					return A5($elm$core$Dict$RBNode_elm_builtin, nColor, nKey, value, nLeft, nRight);
				default:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						nLeft,
						A3($elm$core$Dict$insertHelp, key, value, nRight));
			}
		}
	});
var $elm$core$Dict$insert = F3(
	function (key, value, dict) {
		var _v0 = A3($elm$core$Dict$insertHelp, key, value, dict);
		if ((_v0.$ === -1) && (!_v0.a)) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, 1, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $elm$core$Dict$fromList = function (assocs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, dict) {
				var key = _v0.a;
				var value = _v0.b;
				return A3($elm$core$Dict$insert, key, value, dict);
			}),
		$elm$core$Dict$empty,
		assocs);
};
var $elm$core$Dict$get = F2(
	function (targetKey, dict) {
		get:
		while (true) {
			if (dict.$ === -2) {
				return $elm$core$Maybe$Nothing;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var _v1 = A2($elm$core$Basics$compare, targetKey, key);
				switch (_v1) {
					case 0:
						var $temp$targetKey = targetKey,
							$temp$dict = left;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
					case 1:
						return $elm$core$Maybe$Just(value);
					default:
						var $temp$targetKey = targetKey,
							$temp$dict = right;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
				}
			}
		}
	});
var $author$project$Practice$letterPitch = function (letter) {
	return A2(
		$elm$core$Dict$get,
		letter,
		$elm$core$Dict$fromList(
			_List_fromArray(
				[
					_Utils_Tuple2('C', 0),
					_Utils_Tuple2('D', 2),
					_Utils_Tuple2('E', 4),
					_Utils_Tuple2('F', 5),
					_Utils_Tuple2('G', 7),
					_Utils_Tuple2('A', 9),
					_Utils_Tuple2('B', 11)
				])));
};
var $author$project$Practice$keyFromSlug = function (s) {
	var natural = $author$project$Practice$letterPitch(
		A2($elm$core$String$left, 1, s));
	var _v0 = A2($elm$core$String$dropLeft, 1, s);
	switch (_v0) {
		case '':
			return natural;
		case 's':
			return A2(
				$elm$core$Maybe$map,
				function (n) {
					return A2($elm$core$Basics$modBy, 12, n + 1);
				},
				natural);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Practice$level = F2(
	function (c, mix) {
		switch (c) {
			case 0:
				return mix.a0;
			case 1:
				return mix.ab;
			case 2:
				return mix.a2;
			case 3:
				return mix.a1;
			default:
				return mix.a5;
		}
	});
var $author$project$Practice$maxBars = 16;
var $elm$core$Basics$neq = _Utils_notEqual;
var $author$project$Practice$Bar = F2(
	function (root, q) {
		return {h: q, d: root};
	});
var $elm$core$Maybe$map2 = F3(
	function (func, ma, mb) {
		if (ma.$ === 1) {
			return $elm$core$Maybe$Nothing;
		} else {
			var a = ma.a;
			if (mb.$ === 1) {
				return $elm$core$Maybe$Nothing;
			} else {
				var b = mb.a;
				return $elm$core$Maybe$Just(
					A2(func, a, b));
			}
		}
	});
var $author$project$Practice$Q13 = 8;
var $author$project$Practice$Q6 = 5;
var $author$project$Practice$Q7b9 = 10;
var $author$project$Practice$QMaj7 = 4;
var $author$project$Practice$QMin6 = 6;
var $author$project$Practice$qualities = _List_fromArray(
	[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
var $author$project$Practice$qualFromId = function (id) {
	return $elm$core$List$head(
		A2(
			$elm$core$List$filter,
			function (q) {
				return _Utils_eq(
					$author$project$Practice$qualInfo(q).an,
					id);
			},
			$author$project$Practice$qualities));
};
var $elm$core$String$replace = F3(
	function (before, after, string) {
		return A2(
			$elm$core$String$join,
			after,
			A2($elm$core$String$split, before, string));
	});
var $author$project$Practice$parseChord = function (code) {
	var rootLen = (A3($elm$core$String$slice, 1, 2, code) === 's') ? 2 : 1;
	return A3(
		$elm$core$Maybe$map2,
		$author$project$Practice$Bar,
		$author$project$Practice$keyFromSlug(
			A2($elm$core$String$left, rootLen, code)),
		function () {
			var _v0 = A2($elm$core$String$dropLeft, rootLen, code);
			if (_v0 === '') {
				return $elm$core$Maybe$Just(0);
			} else {
				var id = _v0;
				return $author$project$Practice$qualFromId(
					A3($elm$core$String$replace, 's', '#', id));
			}
		}());
};
var $elm$core$Tuple$second = function (_v0) {
	var y = _v0.b;
	return y;
};
var $author$project$Practice$setLevel = F3(
	function (c, v, mix) {
		switch (c) {
			case 0:
				return _Utils_update(
					mix,
					{a0: v});
			case 1:
				return _Utils_update(
					mix,
					{ab: v});
			case 2:
				return _Utils_update(
					mix,
					{a2: v});
			case 3:
				return _Utils_update(
					mix,
					{a1: v});
			default:
				return _Utils_update(
					mix,
					{a5: v});
		}
	});
var $author$project$Practice$Modern = 1;
var $author$project$Practice$Shuffle = 0;
var $author$project$Practice$styles = _List_fromArray(
	[1, 0, 2]);
var $author$project$Practice$styleFromId = function (id) {
	return $elm$core$List$head(
		A2(
			$elm$core$List$filter,
			function (s) {
				return _Utils_eq(
					$author$project$Practice$styleInfo(s).an,
					id);
			},
			$author$project$Practice$styles));
};
var $author$project$Practice$fromQuery = F2(
	function (query, model) {
		var get = function (k) {
			return A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$second,
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (_v11) {
							var k2 = _v11.a;
							return _Utils_eq(k2, k);
						},
						query)));
		};
		var _int = F4(
			function (k, lo, hi, fallback) {
				return A2(
					$elm$core$Maybe$withDefault,
					fallback,
					A2(
						$elm$core$Maybe$map,
						A2($elm$core$Basics$clamp, lo, hi),
						A2(
							$elm$core$Maybe$andThen,
							$elm$core$String$toInt,
							get(k))));
			});
		var key = A2(
			$elm$core$Maybe$withDefault,
			0,
			A2(
				$elm$core$Maybe$andThen,
				$author$project$Practice$keyFromSlug,
				get('key')));
		var mix = function () {
			var _v4 = A2(
				$elm$core$Maybe$map,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$String$split('-'),
					$elm$core$List$map($elm$core$String$toInt)),
				get('mix'));
			if ((((((((((((!_v4.$) && _v4.a.b) && (!_v4.a.a.$)) && _v4.a.b.b) && (!_v4.a.b.a.$)) && _v4.a.b.b.b) && (!_v4.a.b.b.a.$)) && _v4.a.b.b.b.b) && (!_v4.a.b.b.b.a.$)) && _v4.a.b.b.b.b.b) && (!_v4.a.b.b.b.b.a.$)) && (!_v4.a.b.b.b.b.b.b)) {
				var _v5 = _v4.a;
				var a = _v5.a.a;
				var _v6 = _v5.b;
				var b = _v6.a.a;
				var _v7 = _v6.b;
				var c = _v7.a.a;
				var _v8 = _v7.b;
				var d = _v8.a.a;
				var _v9 = _v8.b;
				var e = _v9.a.a;
				return function (m) {
					return A3(
						$elm$core$List$foldl,
						function (_v10) {
							var ch = _v10.a;
							return A2(
								$author$project$Practice$setLevel,
								ch,
								A3(
									$elm$core$Basics$clamp,
									0,
									100,
									A2($author$project$Practice$level, ch, m)));
						},
						m,
						$author$project$Practice$channels);
				}(
					{ab: b, a0: a, a1: d, a2: c, a5: e});
			} else {
				return $author$project$Practice$defaultMix;
			}
		}();
		var style = A2(
			$elm$core$Maybe$withDefault,
			2,
			A2(
				$elm$core$Maybe$andThen,
				$author$project$Practice$styleFromId,
				get('band')));
		var info = $author$project$Practice$styleInfo(style);
		var chords = $elm$core$Maybe$map(
			A2(
				$elm$core$Basics$composeR,
				$elm$core$String$split('-'),
				$elm$core$List$map($author$project$Practice$parseChord)));
		var chartParam = get('chart');
		var custom = function () {
			var _v3 = chords(chartParam);
			if (!_v3.$) {
				var parsed = _v3.a;
				return ((!$elm$core$List$isEmpty(parsed)) && ((_Utils_cmp(
					$elm$core$List$length(parsed),
					$author$project$Practice$maxBars) < 1) && A2(
					$elm$core$List$all,
					$elm$core$Basics$neq($elm$core$Maybe$Nothing),
					parsed))) ? $elm$core$Maybe$Just(
					A2($elm$core$List$filterMap, $elm$core$Basics$identity, parsed)) : $elm$core$Maybe$Nothing;
			} else {
				return $elm$core$Maybe$Nothing;
			}
		}();
		var moreOpen = _Utils_eq(
			get('more'),
			$elm$core$Maybe$Just('1')) || A2(
			$elm$core$List$any,
			function (b) {
				return !$author$project$Practice$qualInfo(b.h).aO;
			},
			A2($elm$core$Maybe$withDefault, _List_Nil, custom));
		var _v0 = function () {
			var _v1 = _Utils_Tuple2(
				A2($elm$core$Maybe$andThen, $author$project$Practice$presetById, chartParam),
				custom);
			if (!_v1.a.$) {
				var p = _v1.a.a;
				return _Utils_Tuple2(
					$author$project$Practice$FromPreset(p.an),
					A3($author$project$Practice$barsFromPreset, moreOpen, p.an, key));
			} else {
				if (!_v1.b.$) {
					var _v2 = _v1.a;
					var cs = _v1.b.a;
					return _Utils_Tuple2($author$project$Practice$Custom, cs);
				} else {
					return _Utils_Tuple2(
						$author$project$Practice$FromPreset($author$project$Practice$defaultPreset),
						A3($author$project$Practice$barsFromPreset, moreOpen, $author$project$Practice$defaultPreset, key));
				}
			}
		}();
		var source = _v0.a;
		var bars = _v0.b;
		return $author$project$Practice$clampSelected(
			_Utils_update(
				model,
				{
					g: bars,
					A: A4(_int, 'bpm', 40, 200, info.A),
					u: (style === 2) ? info.u : A4(_int, 'feel', 0, 100, info.u),
					bk: key,
					ah: mix,
					D: moreOpen,
					N: source,
					F: style
				}));
	});
var $elm$random$Random$Seed = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$core$Bitwise$shiftRightZfBy = _Bitwise_shiftRightZfBy;
var $elm$random$Random$next = function (_v0) {
	var state0 = _v0.a;
	var incr = _v0.b;
	return A2($elm$random$Random$Seed, ((state0 * 1664525) + incr) >>> 0, incr);
};
var $elm$random$Random$initialSeed = function (x) {
	var _v0 = $elm$random$Random$next(
		A2($elm$random$Random$Seed, 0, 1013904223));
	var state1 = _v0.a;
	var incr = _v0.b;
	var state2 = (state1 + x) >>> 0;
	return $elm$random$Random$next(
		A2($elm$random$Random$Seed, state2, incr));
};
var $author$project$Practice$init = F2(
	function (seed, query) {
		return A2(
			$author$project$Practice$fromQuery,
			query,
			$author$project$Practice$defaults(
				$elm$random$Random$initialSeed(seed)));
	});
var $elm$core$Platform$Cmd$batch = _Platform_batch;
var $elm$core$Platform$Cmd$none = $elm$core$Platform$Cmd$batch(_List_Nil);
var $author$project$Main$optionsByDefault = F2(
	function (compact, practiceOpen) {
		return (!compact) && (!practiceOpen);
	});
var $author$project$Main$Colored = 0;
var $author$project$Main$Monochrome = 1;
var $author$project$Main$Unshaded = 2;
var $author$project$Main$numFrets = 22;
var $author$project$Main$clampFocus = function (_v0) {
	var lo = _v0.a;
	var hi = _v0.b;
	var h = A3($elm$core$Basics$clamp, 0, $author$project$Main$numFrets, hi);
	return _Utils_Tuple2(
		A3($elm$core$Basics$clamp, 0, h, lo),
		h);
};
var $author$project$Main$clampIndex = F2(
	function (xs, i) {
		return A3(
			$elm$core$Basics$clamp,
			0,
			$elm$core$List$length(xs) - 1,
			i);
	});
var $author$project$Main$clampString = function (n) {
	return A2($elm$core$Basics$clamp, 1, n);
};
var $elm$core$Basics$ge = _Utils_ge;
var $author$project$Main$degreeFromSlug = function (str) {
	return A2(
		$elm$core$Maybe$andThen,
		function (d) {
			return ((d >= 1) && (d <= 7)) ? $elm$core$Maybe$Just(d - 1) : $elm$core$Maybe$Nothing;
		},
		$elm$core$String$toInt(str));
};
var $author$project$Main$focusFromSlug = function (str) {
	var _v0 = A2(
		$elm$core$List$map,
		$elm$core$String$toInt,
		A2($elm$core$String$split, '-', str));
	if ((((_v0.b && (!_v0.a.$)) && _v0.b.b) && (!_v0.b.a.$)) && (!_v0.b.b.b)) {
		var lo = _v0.a.a;
		var _v1 = _v0.b;
		var hi = _v1.a.a;
		return $elm$core$Maybe$Just(
			_Utils_Tuple2(lo, hi));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$Maybe$map3 = F4(
	function (func, ma, mb, mc) {
		if (ma.$ === 1) {
			return $elm$core$Maybe$Nothing;
		} else {
			var a = ma.a;
			if (mb.$ === 1) {
				return $elm$core$Maybe$Nothing;
			} else {
				var b = mb.a;
				if (mc.$ === 1) {
					return $elm$core$Maybe$Nothing;
				} else {
					var c = mc.a;
					return $elm$core$Maybe$Just(
						A3(func, a, b, c));
				}
			}
		}
	});
var $author$project$Main$rootFromSlug = function (s) {
	switch (s) {
		case 'C':
			return $elm$core$Maybe$Just(0);
		case 'Cs':
			return $elm$core$Maybe$Just(1);
		case 'D':
			return $elm$core$Maybe$Just(2);
		case 'Ds':
			return $elm$core$Maybe$Just(3);
		case 'E':
			return $elm$core$Maybe$Just(4);
		case 'F':
			return $elm$core$Maybe$Just(5);
		case 'Fs':
			return $elm$core$Maybe$Just(6);
		case 'G':
			return $elm$core$Maybe$Just(7);
		case 'Gs':
			return $elm$core$Maybe$Just(8);
		case 'A':
			return $elm$core$Maybe$Just(9);
		case 'As':
			return $elm$core$Maybe$Just(10);
		case 'B':
			return $elm$core$Maybe$Just(11);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Main$Custom = F2(
	function (a, b) {
		return {$: 63, a: a, b: b};
	});
var $elm$core$List$member = F2(
	function (x, xs) {
		return A2(
			$elm$core$List$any,
			function (a) {
				return _Utils_eq(a, x);
			},
			xs);
	});
var $author$project$Main$scaleIntervals = function (st) {
	scaleIntervals:
	while (true) {
		switch (st.$) {
			case 0:
				return _List_fromArray(
					[0, 2, 4, 7, 9]);
			case 1:
				return _List_fromArray(
					[0, 3, 5, 7, 10]);
			case 3:
				return _List_fromArray(
					[0, 2, 4, 5, 7, 9, 11]);
			case 8:
				return _List_fromArray(
					[0, 2, 3, 5, 7, 8, 10]);
			case 4:
				return _List_fromArray(
					[0, 2, 3, 5, 7, 9, 10]);
			case 7:
				return _List_fromArray(
					[0, 2, 4, 5, 7, 9, 10]);
			case 5:
				return _List_fromArray(
					[0, 1, 3, 5, 7, 8, 10]);
			case 6:
				return _List_fromArray(
					[0, 2, 4, 6, 7, 9, 11]);
			case 9:
				return _List_fromArray(
					[0, 1, 3, 5, 6, 8, 10]);
			case 2:
				return _List_fromArray(
					[0, 2, 3, 4, 7, 9]);
			case 10:
				return _List_fromArray(
					[0, 3, 5, 6, 7, 10]);
			case 11:
				return _List_fromArray(
					[0, 2, 4, 7, 10]);
			case 12:
				return _List_fromArray(
					[0, 3, 5, 7, 9]);
			case 13:
				return _List_fromArray(
					[0, 2, 4, 5, 7, 8, 11]);
			case 14:
				return _List_fromArray(
					[0, 2, 3, 5, 7, 8, 11]);
			case 15:
				return _List_fromArray(
					[0, 2, 3, 6, 7, 9, 10]);
			case 16:
				return _List_fromArray(
					[0, 1, 4, 5, 7, 8, 10]);
			case 17:
				return _List_fromArray(
					[0, 2, 4, 5, 7, 8, 10]);
			case 18:
				return _List_fromArray(
					[0, 2, 3, 5, 7, 9, 11]);
			case 19:
				return _List_fromArray(
					[0, 1, 3, 5, 7, 9, 10]);
			case 20:
				return _List_fromArray(
					[0, 2, 4, 6, 8, 9, 11]);
			case 21:
				return _List_fromArray(
					[0, 2, 4, 6, 7, 9, 10]);
			case 22:
				return _List_fromArray(
					[0, 2, 3, 5, 6, 8, 10]);
			case 23:
				return _List_fromArray(
					[0, 1, 3, 4, 6, 8, 10]);
			case 24:
				return _List_fromArray(
					[0, 2, 4, 5, 7, 9, 10, 11]);
			case 25:
				return _List_fromArray(
					[0, 2, 4, 5, 7, 8, 9, 11]);
			case 26:
				return _List_fromArray(
					[0, 2, 3, 4, 5, 7, 9, 10]);
			case 27:
				return _List_fromArray(
					[0, 1, 3, 4, 6, 7, 9, 10]);
			case 28:
				return _List_fromArray(
					[0, 2, 3, 5, 6, 8, 9, 11]);
			case 29:
				return _List_fromArray(
					[0, 2, 4, 6, 8, 10]);
			case 30:
				return _List_fromArray(
					[0, 1, 4, 5, 7, 8, 11]);
			case 31:
				return _List_fromArray(
					[0, 2, 3, 6, 7, 8, 11]);
			case 32:
				return _List_fromArray(
					[0, 2, 3, 7, 8]);
			case 33:
				return _List_fromArray(
					[0, 1, 5, 7, 10]);
			case 34:
				return A2($elm$core$List$range, 0, 11);
			case 35:
				return A2($elm$core$List$range, 0, 11);
			case 36:
				return _List_Nil;
			case 37:
				return _List_fromArray(
					[0, 4, 7]);
			case 38:
				return _List_fromArray(
					[0, 3, 7]);
			case 39:
				return _List_fromArray(
					[0, 3, 6]);
			case 40:
				return _List_fromArray(
					[0, 4, 8]);
			case 41:
				return _List_fromArray(
					[0, 2, 7]);
			case 42:
				return _List_fromArray(
					[0, 5, 7]);
			case 43:
				return _List_fromArray(
					[0, 4, 7]);
			case 44:
				return _List_fromArray(
					[0, 3, 7]);
			case 45:
				return _List_fromArray(
					[0, 4, 7, 10]);
			case 46:
				return _List_fromArray(
					[0, 4, 7, 11]);
			case 47:
				return _List_fromArray(
					[0, 3, 7, 10]);
			case 48:
				return _List_fromArray(
					[0, 7]);
			case 49:
				return _List_fromArray(
					[0, 7]);
			case 50:
				return _List_fromArray(
					[0, 6]);
			case 51:
				return _List_fromArray(
					[0, 7]);
			case 52:
				return _List_fromArray(
					[0, 2, 7]);
			case 53:
				return _List_fromArray(
					[0, 7]);
			case 54:
				return _List_fromArray(
					[0, 9]);
			case 55:
				return _List_fromArray(
					[0]);
			case 56:
				return _List_fromArray(
					[0, 4, 7, 11]);
			case 57:
				return _List_fromArray(
					[0, 4, 7, 10]);
			case 58:
				return _List_fromArray(
					[0, 3, 7, 10]);
			case 59:
				return _List_fromArray(
					[0, 3, 6, 10]);
			case 60:
				return _List_fromArray(
					[0, 3, 6, 9]);
			case 61:
				var base = st.a;
				var $temp$st = base;
				st = $temp$st;
				continue scaleIntervals;
			case 62:
				var base = st.a;
				var $temp$st = base;
				st = $temp$st;
				continue scaleIntervals;
			default:
				var intervals = st.b;
				return intervals;
		}
	}
};
var $elm$core$List$sortBy = _List_sortBy;
var $elm$core$List$sort = function (xs) {
	return A2($elm$core$List$sortBy, $elm$core$Basics$identity, xs);
};
var $author$project$Main$customScale = F2(
	function (base, intervals) {
		var sorted = $elm$core$List$sort(
			A3(
				$elm$core$List$foldl,
				F2(
					function (i, acc) {
						return A2($elm$core$List$member, i, acc) ? acc : A2($elm$core$List$cons, i, acc);
					}),
				_List_Nil,
				intervals));
		return _Utils_eq(
			sorted,
			$elm$core$List$sort(
				$author$project$Main$scaleIntervals(base))) ? base : A2($author$project$Main$Custom, base, sorted);
	});
var $elm$core$String$cons = _String_cons;
var $elm$core$String$fromChar = function (_char) {
	return A2($elm$core$String$cons, _char, '');
};
var $author$project$Main$Plain = function (a) {
	return {$: 62, a: a};
};
var $author$project$Main$Blank = {$: 36};
var $author$project$Main$ChromaticMajor = {$: 34};
var $author$project$Main$ChromaticMinor = {$: 35};
var $author$project$Main$isChromatic = function (scale) {
	return _Utils_eq(scale, $author$project$Main$ChromaticMinor) || (_Utils_eq(scale, $author$project$Main$ChromaticMajor) || _Utils_eq(scale, $author$project$Main$Blank));
};
var $author$project$Main$ChordDom7 = {$: 45};
var $author$project$Main$ChordMaj7 = {$: 46};
var $author$project$Main$ChordMajor = {$: 43};
var $author$project$Main$ChordMin7 = {$: 47};
var $author$project$Main$ChordMinor = {$: 44};
var $author$project$Main$isCagedChord = function (scale) {
	return A2(
		$elm$core$List$member,
		scale,
		_List_fromArray(
			[$author$project$Main$ChordMajor, $author$project$Main$ChordMinor, $author$project$Main$ChordDom7, $author$project$Main$ChordMaj7, $author$project$Main$ChordMin7]));
};
var $author$project$Main$ChordFourths = {$: 53};
var $author$project$Main$ChordOctave = {$: 55};
var $author$project$Main$ChordPower = {$: 48};
var $author$project$Main$ChordPowerAdd9 = {$: 52};
var $author$project$Main$ChordPowerFlat5 = {$: 50};
var $author$project$Main$ChordPowerFull = {$: 51};
var $author$project$Main$ChordPowerInv = {$: 49};
var $author$project$Main$ChordSixths = {$: 54};
var $author$project$Main$isPowerChord = function (scale) {
	return A2(
		$elm$core$List$member,
		scale,
		_List_fromArray(
			[$author$project$Main$ChordPower, $author$project$Main$ChordPowerInv, $author$project$Main$ChordPowerFlat5, $author$project$Main$ChordPowerFull, $author$project$Main$ChordPowerAdd9, $author$project$Main$ChordFourths, $author$project$Main$ChordSixths, $author$project$Main$ChordOctave]));
};
var $author$project$Main$TriadAug = {$: 40};
var $author$project$Main$TriadDim = {$: 39};
var $author$project$Main$TriadMajor = {$: 37};
var $author$project$Main$TriadMinor = {$: 38};
var $author$project$Main$TriadSus2 = {$: 41};
var $author$project$Main$TriadSus4 = {$: 42};
var $author$project$Main$isTriad = function (scale) {
	return A2(
		$elm$core$List$member,
		scale,
		_List_fromArray(
			[$author$project$Main$TriadMajor, $author$project$Main$TriadMinor, $author$project$Main$TriadDim, $author$project$Main$TriadAug, $author$project$Main$TriadSus2, $author$project$Main$TriadSus4]));
};
var $author$project$Main$isLassoed = function (scale) {
	return $author$project$Main$isTriad(scale) || ($author$project$Main$isCagedChord(scale) || $author$project$Main$isPowerChord(scale));
};
var $author$project$Main$plainOf = function (scale) {
	switch (scale.$) {
		case 61:
			return $elm$core$Maybe$Nothing;
		case 62:
			return $elm$core$Maybe$Nothing;
		default:
			return ($author$project$Main$isChromatic(scale) || $author$project$Main$isLassoed(scale)) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(
				$author$project$Main$Plain(scale));
	}
};
var $author$project$Main$Aeolian = {$: 8};
var $author$project$Main$Altered = {$: 23};
var $author$project$Main$ArpDim7 = {$: 60};
var $author$project$Main$ArpDom7 = {$: 57};
var $author$project$Main$ArpHalfDim = {$: 59};
var $author$project$Main$ArpMaj7 = {$: 56};
var $author$project$Main$ArpMin7 = {$: 58};
var $author$project$Main$BebopDominant = {$: 24};
var $author$project$Main$BebopMajor = {$: 25};
var $author$project$Main$BebopMinor = {$: 26};
var $author$project$Main$Blues = {$: 10};
var $author$project$Main$Diagonal = function (a) {
	return {$: 61, a: a};
};
var $author$project$Main$DimHalfWhole = {$: 27};
var $author$project$Main$DimWholeHalf = {$: 28};
var $author$project$Main$DominantPent = {$: 11};
var $author$project$Main$Dorian = {$: 4};
var $author$project$Main$DorianFlat2 = {$: 19};
var $author$project$Main$DoubleHarmonic = {$: 30};
var $author$project$Main$HarmonicMajor = {$: 13};
var $author$project$Main$HarmonicMinor = {$: 14};
var $author$project$Main$Hirajoshi = {$: 32};
var $author$project$Main$HungarianMinor = {$: 31};
var $author$project$Main$InSen = {$: 33};
var $author$project$Main$Locrian = {$: 9};
var $author$project$Main$LocrianNat2 = {$: 22};
var $author$project$Main$Lydian = {$: 6};
var $author$project$Main$LydianAugmented = {$: 20};
var $author$project$Main$LydianDominant = {$: 21};
var $author$project$Main$MajorBlues = {$: 2};
var $author$project$Main$MajorPent = {$: 0};
var $author$project$Main$MelodicMajor = {$: 17};
var $author$project$Main$MelodicMinor = {$: 18};
var $author$project$Main$MinorPent = {$: 1};
var $author$project$Main$MinorSixPent = {$: 12};
var $author$project$Main$Mixolydian = {$: 7};
var $author$project$Main$Phrygian = {$: 5};
var $author$project$Main$PhrygianDominant = {$: 16};
var $author$project$Main$UkrainianDorian = {$: 15};
var $author$project$Main$WholeTone = {$: 29};
var $author$project$Main$isArpeggio = function (scale) {
	return A2(
		$elm$core$List$member,
		scale,
		_List_fromArray(
			[$author$project$Main$ArpMaj7, $author$project$Main$ArpDom7, $author$project$Main$ArpMin7, $author$project$Main$ArpHalfDim, $author$project$Main$ArpDim7]));
};
var $author$project$Main$diagonalOf = function (scale) {
	switch (scale.$) {
		case 0:
			return $elm$core$Maybe$Just(
				$author$project$Main$Diagonal(scale));
		case 1:
			return $elm$core$Maybe$Just(
				$author$project$Main$Diagonal(scale));
		case 10:
			return $elm$core$Maybe$Just(
				$author$project$Main$Diagonal(scale));
		case 61:
			return $elm$core$Maybe$Nothing;
		case 63:
			return $elm$core$Maybe$Nothing;
		default:
			return $author$project$Main$isArpeggio(scale) ? $elm$core$Maybe$Just(scale) : (A2(
				$elm$core$List$member,
				$elm$core$List$length(
					$author$project$Main$scaleIntervals(scale)),
				_List_fromArray(
					[5, 7])) ? $elm$core$Maybe$Just(
				$author$project$Main$Diagonal(scale)) : $elm$core$Maybe$Nothing);
	}
};
var $author$project$Main$presetFromSlug = function (s) {
	switch (s) {
		case 'major-pent':
			return $elm$core$Maybe$Just($author$project$Main$MajorPent);
		case 'minor-pent':
			return $elm$core$Maybe$Just($author$project$Main$MinorPent);
		case 'major-blues':
			return $elm$core$Maybe$Just($author$project$Main$MajorBlues);
		case 'ionian':
			return $elm$core$Maybe$Just($author$project$Main$Ionian);
		case 'aeolian':
			return $elm$core$Maybe$Just($author$project$Main$Aeolian);
		case 'dorian':
			return $elm$core$Maybe$Just($author$project$Main$Dorian);
		case 'mixolydian':
			return $elm$core$Maybe$Just($author$project$Main$Mixolydian);
		case 'phrygian':
			return $elm$core$Maybe$Just($author$project$Main$Phrygian);
		case 'lydian':
			return $elm$core$Maybe$Just($author$project$Main$Lydian);
		case 'locrian':
			return $elm$core$Maybe$Just($author$project$Main$Locrian);
		case 'blues':
			return $elm$core$Maybe$Just($author$project$Main$Blues);
		case 'dominant-pent':
			return $elm$core$Maybe$Just($author$project$Main$DominantPent);
		case 'minor-6-pent':
			return $elm$core$Maybe$Just($author$project$Main$MinorSixPent);
		case 'harmonic-major':
			return $elm$core$Maybe$Just($author$project$Main$HarmonicMajor);
		case 'harmonic-minor':
			return $elm$core$Maybe$Just($author$project$Main$HarmonicMinor);
		case 'ukrainian-dorian':
			return $elm$core$Maybe$Just($author$project$Main$UkrainianDorian);
		case 'phrygian-dominant':
			return $elm$core$Maybe$Just($author$project$Main$PhrygianDominant);
		case 'melodic-major':
			return $elm$core$Maybe$Just($author$project$Main$MelodicMajor);
		case 'melodic-minor':
			return $elm$core$Maybe$Just($author$project$Main$MelodicMinor);
		case 'dorian-b2':
			return $elm$core$Maybe$Just($author$project$Main$DorianFlat2);
		case 'lydian-augmented':
			return $elm$core$Maybe$Just($author$project$Main$LydianAugmented);
		case 'lydian-dominant':
			return $elm$core$Maybe$Just($author$project$Main$LydianDominant);
		case 'locrian-nat2':
			return $elm$core$Maybe$Just($author$project$Main$LocrianNat2);
		case 'altered':
			return $elm$core$Maybe$Just($author$project$Main$Altered);
		case 'bebop-dominant':
			return $elm$core$Maybe$Just($author$project$Main$BebopDominant);
		case 'bebop-major':
			return $elm$core$Maybe$Just($author$project$Main$BebopMajor);
		case 'bebop-minor':
			return $elm$core$Maybe$Just($author$project$Main$BebopMinor);
		case 'dim-half-whole':
			return $elm$core$Maybe$Just($author$project$Main$DimHalfWhole);
		case 'dim-whole-half':
			return $elm$core$Maybe$Just($author$project$Main$DimWholeHalf);
		case 'whole-tone':
			return $elm$core$Maybe$Just($author$project$Main$WholeTone);
		case 'double-harmonic':
			return $elm$core$Maybe$Just($author$project$Main$DoubleHarmonic);
		case 'hungarian-minor':
			return $elm$core$Maybe$Just($author$project$Main$HungarianMinor);
		case 'hirajoshi':
			return $elm$core$Maybe$Just($author$project$Main$Hirajoshi);
		case 'in-sen':
			return $elm$core$Maybe$Just($author$project$Main$InSen);
		case 'all-notes-major':
			return $elm$core$Maybe$Just($author$project$Main$ChromaticMajor);
		case 'all-notes-minor':
			return $elm$core$Maybe$Just($author$project$Main$ChromaticMinor);
		case 'blank':
			return $elm$core$Maybe$Just($author$project$Main$Blank);
		case 'triad-major':
			return $elm$core$Maybe$Just($author$project$Main$TriadMajor);
		case 'triad-minor':
			return $elm$core$Maybe$Just($author$project$Main$TriadMinor);
		case 'triad-dim':
			return $elm$core$Maybe$Just($author$project$Main$TriadDim);
		case 'triad-aug':
			return $elm$core$Maybe$Just($author$project$Main$TriadAug);
		case 'triad-sus2':
			return $elm$core$Maybe$Just($author$project$Main$TriadSus2);
		case 'triad-sus4':
			return $elm$core$Maybe$Just($author$project$Main$TriadSus4);
		case 'chord-major':
			return $elm$core$Maybe$Just($author$project$Main$ChordMajor);
		case 'chord-minor':
			return $elm$core$Maybe$Just($author$project$Main$ChordMinor);
		case 'chord-7':
			return $elm$core$Maybe$Just($author$project$Main$ChordDom7);
		case 'chord-maj7':
			return $elm$core$Maybe$Just($author$project$Main$ChordMaj7);
		case 'chord-m7':
			return $elm$core$Maybe$Just($author$project$Main$ChordMin7);
		case 'chord-5':
			return $elm$core$Maybe$Just($author$project$Main$ChordPower);
		case 'chord-5-inv':
			return $elm$core$Maybe$Just($author$project$Main$ChordPowerInv);
		case 'chord-b5':
			return $elm$core$Maybe$Just($author$project$Main$ChordPowerFlat5);
		case 'chord-5-full':
			return $elm$core$Maybe$Just($author$project$Main$ChordPowerFull);
		case 'chord-5add9':
			return $elm$core$Maybe$Just($author$project$Main$ChordPowerAdd9);
		case 'chord-4ths':
			return $elm$core$Maybe$Just($author$project$Main$ChordFourths);
		case 'chord-6ths':
			return $elm$core$Maybe$Just($author$project$Main$ChordSixths);
		case 'chord-octave':
			return $elm$core$Maybe$Just($author$project$Main$ChordOctave);
		case 'arp-maj7':
			return $elm$core$Maybe$Just($author$project$Main$ArpMaj7);
		case 'arp-7':
			return $elm$core$Maybe$Just($author$project$Main$ArpDom7);
		case 'arp-m7':
			return $elm$core$Maybe$Just($author$project$Main$ArpMin7);
		case 'arp-m7b5':
			return $elm$core$Maybe$Just($author$project$Main$ArpHalfDim);
		case 'arp-dim7':
			return $elm$core$Maybe$Just($author$project$Main$ArpDim7);
		case 'all-notes':
			return $elm$core$Maybe$Just($author$project$Main$ChromaticMinor);
		case 'diagonal-major-pent':
			return $elm$core$Maybe$Just(
				$author$project$Main$Diagonal($author$project$Main$MajorPent));
		case 'diagonal-pent':
			return $elm$core$Maybe$Just(
				$author$project$Main$Diagonal($author$project$Main$MinorPent));
		case 'diagonal-blues':
			return $elm$core$Maybe$Just(
				$author$project$Main$Diagonal($author$project$Main$Blues));
		case 'diagonal-major':
			return $elm$core$Maybe$Just(
				$author$project$Main$Diagonal($author$project$Main$Ionian));
		case 'diagonal-minor':
			return $elm$core$Maybe$Just(
				$author$project$Main$Diagonal($author$project$Main$Aeolian));
		default:
			return A2($elm$core$String$startsWith, 'diagonal-', s) ? A2(
				$elm$core$Maybe$andThen,
				$author$project$Main$diagonalOf,
				$author$project$Main$presetFromSlug(
					A2(
						$elm$core$String$dropLeft,
						$elm$core$String$length('diagonal-'),
						s))) : $elm$core$Maybe$Nothing;
	}
};
var $elm$core$String$foldr = _String_foldr;
var $elm$core$String$toList = function (string) {
	return A3($elm$core$String$foldr, $elm$core$List$cons, _List_Nil, string);
};
var $author$project$Main$scaleFromSlug = function (str) {
	if (A2($elm$core$String$startsWith, 'plain-', str)) {
		return A2(
			$elm$core$Maybe$andThen,
			$author$project$Main$plainOf,
			$author$project$Main$scaleFromSlug(
				A2(
					$elm$core$String$dropLeft,
					$elm$core$String$length('plain-'),
					str)));
	} else {
		var _v0 = A2($elm$core$String$split, '_', str);
		if ((_v0.b && _v0.b.b) && (!_v0.b.b.b)) {
			var base = _v0.a;
			var _v1 = _v0.b;
			var digits = _v1.a;
			return A2(
				$elm$core$Maybe$map,
				function (b) {
					return A2(
						$author$project$Main$customScale,
						b,
						A2(
							$elm$core$List$filterMap,
							function (c) {
								return $elm$core$List$head(
									A2(
										$elm$core$String$indexes,
										$elm$core$String$fromChar(c),
										'0123456789ab'));
							},
							$elm$core$String$toList(digits)));
				},
				$author$project$Main$presetFromSlug(base));
		} else {
			return $author$project$Main$presetFromSlug(str);
		}
	}
};
var $author$project$Main$StringTrio = function (a) {
	return {$: 1, a: a};
};
var $author$project$Main$stringSetFromSlug = function (s) {
	if (s === 'all') {
		return $elm$core$Maybe$Just($author$project$Main$AllStrings);
	} else {
		var _v0 = A2(
			$elm$core$List$map,
			$elm$core$String$toInt,
			A2($elm$core$String$split, '-', s));
		if ((((((_v0.b && (!_v0.a.$)) && _v0.b.b) && (!_v0.b.a.$)) && _v0.b.b.b) && (!_v0.b.b.a.$)) && (!_v0.b.b.b.b)) {
			var a = _v0.a.a;
			var _v1 = _v0.b;
			var b = _v1.a.a;
			var _v2 = _v1.b;
			var c = _v2.a.a;
			return ((a >= 1) && (_Utils_eq(b, a + 1) && _Utils_eq(c, a + 2))) ? $elm$core$Maybe$Just(
				$author$project$Main$StringTrio(a)) : $elm$core$Maybe$Nothing;
		} else {
			return $elm$core$Maybe$Nothing;
		}
	}
};
var $author$project$Main$neckFromSlug = function (str) {
	var _v0 = A2($elm$core$String$split, '.', str);
	_v0$2:
	while (true) {
		if (_v0.b && _v0.b.b) {
			if (!_v0.b.b.b) {
				var r = _v0.a;
				var _v1 = _v0.b;
				var sc = _v1.a;
				return A3(
					$elm$core$Maybe$map2,
					F2(
						function (root, scale) {
							return {O: $elm$core$Maybe$Nothing, d: root, a: scale, z: $author$project$Main$AllStrings};
						}),
					$author$project$Main$rootFromSlug(r),
					$author$project$Main$scaleFromSlug(sc));
			} else {
				if (!_v0.b.b.b.b) {
					var r = _v0.a;
					var _v2 = _v0.b;
					var sc = _v2.a;
					var _v3 = _v2.b;
					var extra = _v3.a;
					return A2($elm$core$String$startsWith, 'd', extra) ? A4(
						$elm$core$Maybe$map3,
						F3(
							function (root, scale, degree) {
								return {
									O: $elm$core$Maybe$Just(degree),
									d: root,
									a: scale,
									z: $author$project$Main$AllStrings
								};
							}),
						$author$project$Main$rootFromSlug(r),
						$author$project$Main$scaleFromSlug(sc),
						$author$project$Main$degreeFromSlug(
							A2($elm$core$String$dropLeft, 1, extra))) : A4(
						$elm$core$Maybe$map3,
						F3(
							function (root, scale, stringSet) {
								return {O: $elm$core$Maybe$Nothing, d: root, a: scale, z: stringSet};
							}),
						$author$project$Main$rootFromSlug(r),
						$author$project$Main$scaleFromSlug(sc),
						$author$project$Main$stringSetFromSlug(extra));
				} else {
					break _v0$2;
				}
			}
		} else {
			break _v0$2;
		}
	}
	return $elm$core$Maybe$Nothing;
};
var $author$project$Main$normalizeSet = F2(
	function (n, set) {
		if (set.$ === 1) {
			var t = set.a;
			return ((t >= 1) && (_Utils_cmp(t, n - 2) < 1)) ? set : $author$project$Main$AllStrings;
		} else {
			return $author$project$Main$AllStrings;
		}
	});
var $author$project$Main$normalizeNeck = F2(
	function (n, neck) {
		return _Utils_update(
			neck,
			{
				z: A2($author$project$Main$normalizeSet, n, neck.z)
			});
	});
var $author$project$Main$ChordTonesTab = 2;
var $author$project$Main$ChordsTab = 1;
var $author$project$Main$NotesTab = 3;
var $author$project$Main$ScalesTab = 0;
var $author$project$Main$pickerTabFromSlug = function (slug) {
	switch (slug) {
		case 'scales':
			return $elm$core$Maybe$Just(0);
		case 'chords':
			return $elm$core$Maybe$Just(1);
		case 'chord-tones':
			return $elm$core$Maybe$Just(2);
		case 'notes':
			return $elm$core$Maybe$Just(3);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Main$standardTuning = {
	r: 'Standard',
	m: 'standard',
	i: _List_fromArray(
		[4, 11, 7, 2, 9, 4])
};
var $author$project$Main$stringCount = function (t) {
	return A2(
		$elm$core$Basics$max,
		1,
		$elm$core$List$length(t.i));
};
var $author$project$Main$customName = 'Custom';
var $author$project$Main$rootSlug = function (n) {
	var _v0 = A2($elm$core$Basics$modBy, 12, n);
	switch (_v0) {
		case 0:
			return 'C';
		case 1:
			return 'Cs';
		case 2:
			return 'D';
		case 3:
			return 'Ds';
		case 4:
			return 'E';
		case 5:
			return 'F';
		case 6:
			return 'Fs';
		case 7:
			return 'G';
		case 8:
			return 'Gs';
		case 9:
			return 'A';
		case 10:
			return 'As';
		case 11:
			return 'B';
		default:
			return 'A';
	}
};
var $author$project$Main$customFrom = function (strings) {
	return {
		r: $author$project$Main$customName,
		m: A2(
			$elm$core$String$join,
			'-',
			A2($elm$core$List$map, $author$project$Main$rootSlug, strings)),
		i: strings
	};
};
var $author$project$Main$extendedTunings = _List_fromArray(
	[
		{
		r: 'Drop A',
		m: 'drop-a',
		i: _List_fromArray(
			[4, 11, 7, 2, 9, 4, 9])
	},
		{
		r: 'A Standard',
		m: 'a-standard',
		i: _List_fromArray(
			[2, 9, 5, 0, 7, 2, 9])
	},
		{
		r: 'Russian (Open G)',
		m: 'russian',
		i: _List_fromArray(
			[2, 11, 7, 2, 11, 7, 2])
	},
		{
		r: 'Drop E',
		m: 'drop-e',
		i: _List_fromArray(
			[4, 11, 7, 2, 9, 4, 11, 4])
	},
		{
		r: 'E Standard',
		m: 'e-standard',
		i: _List_fromArray(
			[2, 9, 5, 0, 7, 2, 9, 4])
	}
	]);
var $author$project$Main$generated = F4(
	function (name, base, n, note) {
		return {
			r: name,
			m: (n === 6) ? base : (base + ('-' + $elm$core$String$fromInt(n))),
			i: A2(
				$elm$core$List$map,
				function (s) {
					return A2(
						$elm$core$Basics$modBy,
						12,
						note(s));
				},
				A2($elm$core$List$range, 1, n))
		};
	});
var $author$project$Main$fourthsFor = function (n) {
	return A4(
		$author$project$Main$generated,
		'All Fourths',
		'all-fourths',
		n,
		function (s) {
			return 5 - (5 * (s - 1));
		});
};
var $author$project$Main$maxStrings = 1000;
var $author$project$Main$referenceOpen = function (s) {
	return (s <= 6) ? A2(
		$elm$core$Maybe$withDefault,
		4,
		$elm$core$List$head(
			A2($elm$core$List$drop, s - 1, $author$project$Main$standardTuning.i))) : A2($elm$core$Basics$modBy, 12, 4 - (5 * (s - 6)));
};
var $author$project$Main$standardFor = function (n) {
	return A4($author$project$Main$generated, 'Standard', 'standard', n, $author$project$Main$referenceOpen);
};
var $author$project$Main$thirdsFor = function (n) {
	return A4(
		$author$project$Main$generated,
		'All Major Thirds',
		'all-major-thirds',
		n,
		function (s) {
			return 0 - (4 * (s - 1));
		});
};
var $author$project$Main$generatedFromSlug = function (s) {
	var _v0 = $elm$core$List$reverse(
		A2($elm$core$String$split, '-', s));
	if (_v0.b) {
		var last = _v0.a;
		var rest = _v0.b;
		var _v1 = $elm$core$String$toInt(last);
		if (!_v1.$) {
			var n = _v1.a;
			if ((n >= 1) && (_Utils_cmp(n, $author$project$Main$maxStrings) < 1)) {
				var _v2 = A2(
					$elm$core$String$join,
					'-',
					$elm$core$List$reverse(rest));
				switch (_v2) {
					case 'standard':
						return $elm$core$Maybe$Just(
							$author$project$Main$standardFor(n));
					case 'all-fourths':
						return $elm$core$Maybe$Just(
							$author$project$Main$fourthsFor(n));
					case 'all-major-thirds':
						return $elm$core$Maybe$Just(
							$author$project$Main$thirdsFor(n));
					default:
						return $elm$core$Maybe$Nothing;
				}
			} else {
				return $elm$core$Maybe$Nothing;
			}
		} else {
			return $elm$core$Maybe$Nothing;
		}
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Main$tunings = _List_fromArray(
	[
		$author$project$Main$standardTuning,
		{
		r: 'Drop D',
		m: 'drop-d',
		i: _List_fromArray(
			[4, 11, 7, 2, 9, 2])
	},
		{
		r: 'D♯/E♭ Standard',
		m: 'eb-standard',
		i: _List_fromArray(
			[3, 10, 6, 1, 8, 3])
	},
		{
		r: 'D Standard',
		m: 'd-standard',
		i: _List_fromArray(
			[2, 9, 5, 0, 7, 2])
	},
		{
		r: 'Drop C',
		m: 'drop-c',
		i: _List_fromArray(
			[2, 9, 5, 0, 7, 0])
	},
		{
		r: 'C♯/D♭ Standard',
		m: 'cs-standard',
		i: _List_fromArray(
			[1, 8, 4, 11, 6, 1])
	},
		$author$project$Main$fourthsFor(6),
		$author$project$Main$thirdsFor(6),
		{
		r: 'DADGAD',
		m: 'dadgad',
		i: _List_fromArray(
			[2, 9, 7, 2, 9, 2])
	},
		{
		r: 'Open G',
		m: 'open-g',
		i: _List_fromArray(
			[2, 11, 7, 2, 7, 2])
	},
		{
		r: 'Open D',
		m: 'open-d',
		i: _List_fromArray(
			[2, 9, 6, 2, 9, 2])
	},
		{
		r: 'Open E',
		m: 'open-e',
		i: _List_fromArray(
			[4, 11, 8, 4, 11, 4])
	}
	]);
var $author$project$Main$tuningFromSlug = function (s) {
	var _v0 = A2(
		$elm$core$List$filter,
		function (t) {
			return _Utils_eq(t.m, s);
		},
		_Utils_ap($author$project$Main$tunings, $author$project$Main$extendedTunings));
	if (_v0.b) {
		var match = _v0.a;
		return $elm$core$Maybe$Just(match);
	} else {
		var _v1 = $author$project$Main$generatedFromSlug(s);
		if (!_v1.$) {
			var t = _v1.a;
			return $elm$core$Maybe$Just(t);
		} else {
			var tokens = A2($elm$core$String$split, '-', s);
			var parsed = A2($elm$core$List$filterMap, $author$project$Main$rootFromSlug, tokens);
			return (_Utils_eq(
				$elm$core$List$length(parsed),
				$elm$core$List$length(tokens)) && (_Utils_cmp(
				$elm$core$List$length(parsed),
				$author$project$Main$maxStrings) < 1)) ? $elm$core$Maybe$Just(
				$author$project$Main$customFrom(parsed)) : $elm$core$Maybe$Nothing;
		}
	}
};
var $author$project$Main$parseUrl = function (url) {
	var pairs = A2(
		$elm$core$List$filterMap,
		function (pair) {
			var _v5 = A2($elm$core$String$split, '=', pair);
			if ((_v5.b && _v5.b.b) && (!_v5.b.b.b)) {
				var k = _v5.a;
				var _v6 = _v5.b;
				var v = _v6.a;
				return $elm$core$Maybe$Just(
					_Utils_Tuple2(k, v));
			} else {
				return $elm$core$Maybe$Nothing;
			}
		},
		A2(
			$elm$core$String$split,
			'&',
			A2($elm$core$Maybe$withDefault, '', url.a9)));
	var lookup = function (k) {
		return A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$second,
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (_v4) {
						var k2 = _v4.a;
						return _Utils_eq(k2, k);
					},
					pairs)));
	};
	var scale = A2(
		$elm$core$Maybe$withDefault,
		$author$project$Main$defaultNeck.a,
		A2(
			$elm$core$Maybe$andThen,
			$author$project$Main$scaleFromSlug,
			lookup('scale')));
	var stringSet = A2(
		$elm$core$Maybe$withDefault,
		$author$project$Main$AllStrings,
		A2(
			$elm$core$Maybe$andThen,
			$author$project$Main$stringSetFromSlug,
			lookup('strings')));
	var single = {
		O: A2(
			$elm$core$Maybe$andThen,
			$author$project$Main$degreeFromSlug,
			lookup('degree')),
		d: A2(
			$elm$core$Maybe$withDefault,
			$author$project$Main$defaultNeck.d,
			A2(
				$elm$core$Maybe$andThen,
				$author$project$Main$rootFromSlug,
				lookup('root'))),
		a: scale,
		z: stringSet
	};
	var tuning = A2(
		$elm$core$Maybe$withDefault,
		$author$project$Main$standardTuning,
		A2(
			$elm$core$Maybe$andThen,
			$author$project$Main$tuningFromSlug,
			lookup('tuning')));
	var strings = $author$project$Main$stringCount(tuning);
	var legacyRoots = A2(
		$elm$core$List$map,
		function (r) {
			return {O: $elm$core$Maybe$Nothing, d: r, a: scale, z: stringSet};
		},
		A2(
			$elm$core$Maybe$withDefault,
			_List_Nil,
			A2(
				$elm$core$Maybe$map,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$String$split('-'),
					$elm$core$List$filterMap($author$project$Main$rootFromSlug)),
				lookup('roots'))));
	var necks = function () {
		var _v1 = A2(
			$elm$core$Maybe$map,
			A2(
				$elm$core$Basics$composeR,
				$elm$core$String$split(','),
				$elm$core$List$filterMap($author$project$Main$neckFromSlug)),
			lookup('necks'));
		if ((!_v1.$) && _v1.a.b) {
			var _v2 = _v1.a;
			var first = _v2.a;
			var rest = _v2.b;
			return A2($elm$core$List$cons, first, rest);
		} else {
			if (legacyRoots.b) {
				var first = legacyRoots.a;
				var rest = legacyRoots.b;
				return A2($elm$core$List$cons, first, rest);
			} else {
				return _List_fromArray(
					[single]);
			}
		}
	}();
	return {
		j: A2(
			$author$project$Main$clampIndex,
			necks,
			A2(
				$elm$core$Maybe$withDefault,
				0,
				A2(
					$elm$core$Maybe$andThen,
					$elm$core$String$toInt,
					lookup('active')))),
		J: _Utils_eq(
			lookup('degrees'),
			$elm$core$Maybe$Just('1')),
		v: A2(
			$elm$core$Maybe$map,
			$author$project$Main$clampFocus,
			A2(
				$elm$core$Maybe$andThen,
				$author$project$Main$focusFromSlug,
				lookup('focus'))),
		e: A2(
			$elm$core$List$map,
			$author$project$Main$normalizeNeck(strings),
			necks),
		bn: function () {
			var _v0 = lookup('options');
			_v0$2:
			while (true) {
				if (!_v0.$) {
					switch (_v0.a) {
						case '1':
							return $elm$core$Maybe$Just(true);
						case '0':
							return $elm$core$Maybe$Just(false);
						default:
							break _v0$2;
					}
				} else {
					break _v0$2;
				}
			}
			return $elm$core$Maybe$Nothing;
		}(),
		H: A2(
			$elm$core$Maybe$andThen,
			$author$project$Main$pickerTabFromSlug,
			lookup('tab')),
		k: _Utils_eq(
			lookup('practice'),
			$elm$core$Maybe$Just('1')),
		a9: pairs,
		s: _Utils_eq(
			lookup('shading'),
			$elm$core$Maybe$Just('off')) ? 2 : (_Utils_eq(
			lookup('mono'),
			$elm$core$Maybe$Just('1')) ? 1 : 0),
		y: A2(
			$elm$core$Maybe$map,
			$author$project$Main$clampString(strings),
			A2(
				$elm$core$Maybe$andThen,
				$elm$core$String$toInt,
				lookup('string'))),
		b: tuning,
		W: _Utils_eq(
			lookup('cols'),
			$elm$core$Maybe$Just('2'))
	};
};
var $author$project$Main$baseScale = function (scale) {
	if (scale.$ === 63) {
		var base = scale.a;
		return base;
	} else {
		return scale;
	}
};
var $author$project$Main$boxedOf = function (scale) {
	switch (scale.$) {
		case 61:
			var base = scale.a;
			return base;
		case 62:
			var base = scale.a;
			return base;
		default:
			return scale;
	}
};
var $author$project$Main$tabOf = function (scale) {
	var base = $author$project$Main$baseScale(
		$author$project$Main$boxedOf(scale));
	return ($author$project$Main$isCagedChord(base) || $author$project$Main$isPowerChord(base)) ? 1 : (($author$project$Main$isTriad(base) || $author$project$Main$isArpeggio(base)) ? 2 : ($author$project$Main$isChromatic(base) ? 3 : 0));
};
var $author$project$Main$init = F3(
	function (_v0, url, key) {
		var seed = _v0.bC;
		var width = _v0.bK;
		var state = $author$project$Main$parseUrl(url);
		var compact = _Utils_cmp(width, $author$project$Main$compactWidth) < 0;
		var activeScale = A2(
			$elm$core$Maybe$withDefault,
			$author$project$Main$defaultNeck.a,
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.a;
				},
				$elm$core$List$head(
					A2($elm$core$List$drop, state.j, state.e))));
		return _Utils_Tuple2(
			{
				j: state.j,
				S: compact,
				J: state.J,
				X: $elm$core$Maybe$Nothing,
				v: state.v,
				bk: key,
				e: state.e,
				H: A2(
					$elm$core$Maybe$withDefault,
					$author$project$Main$tabOf(activeScale),
					state.H),
				aa: A2($author$project$Practice$init, seed, state.a9),
				k: state.k,
				P: (!compact) && (!state.k),
				s: state.s,
				y: state.y,
				b: state.b,
				aq: false,
				W: state.W,
				I: A2(
					$elm$core$Maybe$withDefault,
					A2($author$project$Main$optionsByDefault, compact, state.k),
					state.bn),
				aN: false
			},
			$elm$core$Platform$Cmd$none);
	});
var $elm$json$Json$Decode$int = _Json_decodeInt;
var $author$project$Main$DragEnd = {$: 22};
var $author$project$Main$DragMove = function (a) {
	return {$: 21, a: a};
};
var $author$project$Main$PracticeMsg = function (a) {
	return {$: 29, a: a};
};
var $author$project$Main$WakeLockChanged = function (a) {
	return {$: 26, a: a};
};
var $author$project$Main$WindowResized = function (a) {
	return {$: 17, a: a};
};
var $elm$core$Platform$Sub$batch = _Platform_batch;
var $elm$json$Json$Decode$float = _Json_decodeFloat;
var $author$project$Main$clientY = A2($elm$json$Json$Decode$field, 'clientY', $elm$json$Json$Decode$float);
var $elm$core$Platform$Sub$map = _Platform_map;
var $elm$core$Platform$Sub$none = $elm$core$Platform$Sub$batch(_List_Nil);
var $elm$browser$Browser$Events$Document = 0;
var $elm$browser$Browser$Events$MySub = F3(
	function (a, b, c) {
		return {$: 0, a: a, b: b, c: c};
	});
var $elm$browser$Browser$Events$State = F2(
	function (subs, pids) {
		return {cb: pids, cp: subs};
	});
var $elm$browser$Browser$Events$init = $elm$core$Task$succeed(
	A2($elm$browser$Browser$Events$State, _List_Nil, $elm$core$Dict$empty));
var $elm$browser$Browser$Events$nodeToKey = function (node) {
	if (!node) {
		return 'd_';
	} else {
		return 'w_';
	}
};
var $elm$browser$Browser$Events$addKey = function (sub) {
	var node = sub.a;
	var name = sub.b;
	return _Utils_Tuple2(
		_Utils_ap(
			$elm$browser$Browser$Events$nodeToKey(node),
			name),
		sub);
};
var $elm$core$Process$kill = _Scheduler_kill;
var $elm$core$Dict$foldl = F3(
	function (func, acc, dict) {
		foldl:
		while (true) {
			if (dict.$ === -2) {
				return acc;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldl, func, acc, left)),
					$temp$dict = right;
				func = $temp$func;
				acc = $temp$acc;
				dict = $temp$dict;
				continue foldl;
			}
		}
	});
var $elm$core$Dict$merge = F6(
	function (leftStep, bothStep, rightStep, leftDict, rightDict, initialResult) {
		var stepState = F3(
			function (rKey, rValue, _v0) {
				stepState:
				while (true) {
					var list = _v0.a;
					var result = _v0.b;
					if (!list.b) {
						return _Utils_Tuple2(
							list,
							A3(rightStep, rKey, rValue, result));
					} else {
						var _v2 = list.a;
						var lKey = _v2.a;
						var lValue = _v2.b;
						var rest = list.b;
						if (_Utils_cmp(lKey, rKey) < 0) {
							var $temp$rKey = rKey,
								$temp$rValue = rValue,
								$temp$_v0 = _Utils_Tuple2(
								rest,
								A3(leftStep, lKey, lValue, result));
							rKey = $temp$rKey;
							rValue = $temp$rValue;
							_v0 = $temp$_v0;
							continue stepState;
						} else {
							if (_Utils_cmp(lKey, rKey) > 0) {
								return _Utils_Tuple2(
									list,
									A3(rightStep, rKey, rValue, result));
							} else {
								return _Utils_Tuple2(
									rest,
									A4(bothStep, lKey, lValue, rValue, result));
							}
						}
					}
				}
			});
		var _v3 = A3(
			$elm$core$Dict$foldl,
			stepState,
			_Utils_Tuple2(
				$elm$core$Dict$toList(leftDict),
				initialResult),
			rightDict);
		var leftovers = _v3.a;
		var intermediateResult = _v3.b;
		return A3(
			$elm$core$List$foldl,
			F2(
				function (_v4, result) {
					var k = _v4.a;
					var v = _v4.b;
					return A3(leftStep, k, v, result);
				}),
			intermediateResult,
			leftovers);
	});
var $elm$browser$Browser$Events$Event = F2(
	function (key, event) {
		return {bV: event, bk: key};
	});
var $elm$core$Platform$sendToSelf = _Platform_sendToSelf;
var $elm$browser$Browser$Events$spawn = F3(
	function (router, key, _v0) {
		var node = _v0.a;
		var name = _v0.b;
		var actualNode = function () {
			if (!node) {
				return _Browser_doc;
			} else {
				return _Browser_window;
			}
		}();
		return A2(
			$elm$core$Task$map,
			function (value) {
				return _Utils_Tuple2(key, value);
			},
			A3(
				_Browser_on,
				actualNode,
				name,
				function (event) {
					return A2(
						$elm$core$Platform$sendToSelf,
						router,
						A2($elm$browser$Browser$Events$Event, key, event));
				}));
	});
var $elm$core$Dict$union = F2(
	function (t1, t2) {
		return A3($elm$core$Dict$foldl, $elm$core$Dict$insert, t2, t1);
	});
var $elm$browser$Browser$Events$onEffects = F3(
	function (router, subs, state) {
		var stepRight = F3(
			function (key, sub, _v6) {
				var deads = _v6.a;
				var lives = _v6.b;
				var news = _v6.c;
				return _Utils_Tuple3(
					deads,
					lives,
					A2(
						$elm$core$List$cons,
						A3($elm$browser$Browser$Events$spawn, router, key, sub),
						news));
			});
		var stepLeft = F3(
			function (_v4, pid, _v5) {
				var deads = _v5.a;
				var lives = _v5.b;
				var news = _v5.c;
				return _Utils_Tuple3(
					A2($elm$core$List$cons, pid, deads),
					lives,
					news);
			});
		var stepBoth = F4(
			function (key, pid, _v2, _v3) {
				var deads = _v3.a;
				var lives = _v3.b;
				var news = _v3.c;
				return _Utils_Tuple3(
					deads,
					A3($elm$core$Dict$insert, key, pid, lives),
					news);
			});
		var newSubs = A2($elm$core$List$map, $elm$browser$Browser$Events$addKey, subs);
		var _v0 = A6(
			$elm$core$Dict$merge,
			stepLeft,
			stepBoth,
			stepRight,
			state.cb,
			$elm$core$Dict$fromList(newSubs),
			_Utils_Tuple3(_List_Nil, $elm$core$Dict$empty, _List_Nil));
		var deadPids = _v0.a;
		var livePids = _v0.b;
		var makeNewPids = _v0.c;
		return A2(
			$elm$core$Task$andThen,
			function (pids) {
				return $elm$core$Task$succeed(
					A2(
						$elm$browser$Browser$Events$State,
						newSubs,
						A2(
							$elm$core$Dict$union,
							livePids,
							$elm$core$Dict$fromList(pids))));
			},
			A2(
				$elm$core$Task$andThen,
				function (_v1) {
					return $elm$core$Task$sequence(makeNewPids);
				},
				$elm$core$Task$sequence(
					A2($elm$core$List$map, $elm$core$Process$kill, deadPids))));
	});
var $elm$browser$Browser$Events$onSelfMsg = F3(
	function (router, _v0, state) {
		var event = _v0.bV;
		var key = _v0.bk;
		var toMessage = function (_v2) {
			var subKey = _v2.a;
			var _v3 = _v2.b;
			var node = _v3.a;
			var name = _v3.b;
			var decoder = _v3.c;
			return _Utils_eq(subKey, key) ? A2(_Browser_decodeEvent, decoder, event) : $elm$core$Maybe$Nothing;
		};
		var messages = A2($elm$core$List$filterMap, toMessage, state.cp);
		return A2(
			$elm$core$Task$andThen,
			function (_v1) {
				return $elm$core$Task$succeed(state);
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Platform$sendToApp(router),
					messages)));
	});
var $elm$browser$Browser$Events$subMap = F2(
	function (func, _v0) {
		var node = _v0.a;
		var name = _v0.b;
		var decoder = _v0.c;
		return A3(
			$elm$browser$Browser$Events$MySub,
			node,
			name,
			A2($elm$json$Json$Decode$map, func, decoder));
	});
_Platform_effectManagers['Browser.Events'] = _Platform_createManager($elm$browser$Browser$Events$init, $elm$browser$Browser$Events$onEffects, $elm$browser$Browser$Events$onSelfMsg, 0, $elm$browser$Browser$Events$subMap);
var $elm$browser$Browser$Events$subscription = _Platform_leaf('Browser.Events');
var $elm$browser$Browser$Events$on = F3(
	function (node, name, decoder) {
		return $elm$browser$Browser$Events$subscription(
			A3($elm$browser$Browser$Events$MySub, node, name, decoder));
	});
var $elm$browser$Browser$Events$onMouseMove = A2($elm$browser$Browser$Events$on, 0, 'mousemove');
var $elm$browser$Browser$Events$onMouseUp = A2($elm$browser$Browser$Events$on, 0, 'mouseup');
var $elm$browser$Browser$Events$Window = 1;
var $elm$browser$Browser$Events$onResize = function (func) {
	return A3(
		$elm$browser$Browser$Events$on,
		1,
		'resize',
		A2(
			$elm$json$Json$Decode$field,
			'target',
			A3(
				$elm$json$Json$Decode$map2,
				func,
				A2($elm$json$Json$Decode$field, 'innerWidth', $elm$json$Json$Decode$int),
				A2($elm$json$Json$Decode$field, 'innerHeight', $elm$json$Json$Decode$int))));
};
var $author$project$Practice$FromBand = function (a) {
	return {$: 18, a: a};
};
var $elm$json$Json$Decode$value = _Json_decodeValue;
var $author$project$Practice$bandIn = _Platform_incomingPort('bandIn', $elm$json$Json$Decode$value);
var $author$project$Practice$FlipMinor = {$: 14};
var $author$project$Practice$NudgeQuality = function (a) {
	return {$: 13, a: a};
};
var $author$project$Practice$NudgeRoot = function (a) {
	return {$: 11, a: a};
};
var $author$project$Practice$SetRoot = function (a) {
	return {$: 10, a: a};
};
var $author$project$Practice$Step = function (a) {
	return {$: 9, a: a};
};
var $author$project$Practice$TogglePlay = {$: 0};
var $elm$json$Json$Decode$at = F2(
	function (fields, decoder) {
		return A3($elm$core$List$foldr, $elm$json$Json$Decode$field, decoder, fields);
	});
var $elm$json$Json$Decode$bool = _Json_decodeBool;
var $elm$json$Json$Decode$fail = _Json_fail;
var $elm$json$Json$Decode$map6 = _Json_map6;
var $elm$core$Basics$negate = function (n) {
	return -n;
};
var $elm$json$Json$Decode$oneOf = _Json_oneOf;
var $elm$json$Json$Decode$string = _Json_decodeString;
var $elm$core$String$toUpper = _String_toUpper;
var $author$project$Practice$keyDecoder = A2(
	$elm$json$Json$Decode$andThen,
	A2(
		$elm$core$Basics$composeR,
		$elm$core$Maybe$map($elm$json$Json$Decode$succeed),
		$elm$core$Maybe$withDefault(
			$elm$json$Json$Decode$fail('not ours'))),
	A7(
		$elm$json$Json$Decode$map6,
		F6(
			function (key, shift, meta, ctrl, alt, tag) {
				if (meta || (ctrl || (alt || A2(
					$elm$core$List$member,
					tag,
					_List_fromArray(
						['INPUT', 'SELECT', 'TEXTAREA']))))) {
					return $elm$core$Maybe$Nothing;
				} else {
					switch (key) {
						case ' ':
							return $elm$core$Maybe$Just($author$project$Practice$TogglePlay);
						case 'ArrowRight':
							return $elm$core$Maybe$Just(
								$author$project$Practice$Step(1));
						case 'ArrowLeft':
							return $elm$core$Maybe$Just(
								$author$project$Practice$Step(-1));
						case 'ArrowUp':
							return $elm$core$Maybe$Just(
								shift ? $author$project$Practice$NudgeQuality(1) : $author$project$Practice$NudgeRoot(1));
						case 'ArrowDown':
							return $elm$core$Maybe$Just(
								shift ? $author$project$Practice$NudgeQuality(-1) : $author$project$Practice$NudgeRoot(-1));
						default:
							var _v1 = $elm$core$String$toUpper(key);
							if (_v1 === 'M') {
								return $elm$core$Maybe$Just($author$project$Practice$FlipMinor);
							} else {
								var letter = _v1;
								return A2(
									$elm$core$Maybe$map,
									$author$project$Practice$SetRoot,
									$author$project$Practice$letterPitch(letter));
							}
					}
				}
			}),
		A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'shiftKey', $elm$json$Json$Decode$bool),
		A2($elm$json$Json$Decode$field, 'metaKey', $elm$json$Json$Decode$bool),
		A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool),
		A2($elm$json$Json$Decode$field, 'altKey', $elm$json$Json$Decode$bool),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$at,
					_List_fromArray(
						['target', 'tagName']),
					$elm$json$Json$Decode$string),
					$elm$json$Json$Decode$succeed('')
				]))));
var $elm$browser$Browser$Events$onKeyDown = A2($elm$browser$Browser$Events$on, 0, 'keydown');
var $author$project$Practice$subscriptions = F2(
	function (open, _v0) {
		return $elm$core$Platform$Sub$batch(
			_List_fromArray(
				[
					$author$project$Practice$bandIn($author$project$Practice$FromBand),
					open ? $elm$browser$Browser$Events$onKeyDown($author$project$Practice$keyDecoder) : $elm$core$Platform$Sub$none
				]));
	});
var $author$project$Main$wakeLockChanged = _Platform_incomingPort('wakeLockChanged', $elm$json$Json$Decode$bool);
var $author$project$Main$subscriptions = function (model) {
	return $elm$core$Platform$Sub$batch(
		_List_fromArray(
			[
				$author$project$Main$wakeLockChanged($author$project$Main$WakeLockChanged),
				A2(
				$elm$core$Platform$Sub$map,
				$author$project$Main$PracticeMsg,
				A2($author$project$Practice$subscriptions, model.k, model.aa)),
				$elm$browser$Browser$Events$onResize(
				F2(
					function (w, _v0) {
						return $author$project$Main$WindowResized(w);
					})),
				function () {
				var _v1 = model.X;
				if (!_v1.$) {
					return $elm$core$Platform$Sub$batch(
						_List_fromArray(
							[
								$elm$browser$Browser$Events$onMouseMove(
								A2($elm$json$Json$Decode$map, $author$project$Main$DragMove, $author$project$Main$clientY)),
								$elm$browser$Browser$Events$onMouseUp(
								$elm$json$Json$Decode$succeed($author$project$Main$DragEnd))
							]));
				} else {
					return $elm$core$Platform$Sub$none;
				}
			}()
			]));
};
var $author$project$Main$activeNeck = function (model) {
	return A2(
		$elm$core$Maybe$withDefault,
		$author$project$Main$defaultNeck,
		$elm$core$List$head(
			A2(
				$elm$core$List$drop,
				A2($author$project$Main$clampIndex, model.e, model.j),
				model.e)));
};
var $author$project$Practice$queryKeys = _List_fromArray(
	['band', 'bpm', 'feel', 'key', 'chart', 'more', 'mix']);
var $author$project$Practice$bandOut = _Platform_outgoingPort('bandOut', $elm$core$Basics$identity);
var $elm$json$Json$Encode$object = function (pairs) {
	return _Json_wrap(
		A3(
			$elm$core$List$foldl,
			F2(
				function (_v0, obj) {
					var k = _v0.a;
					var v = _v0.b;
					return A3(_Json_addField, k, v, obj);
				}),
			_Json_emptyObject(0),
			pairs));
};
var $elm$json$Json$Encode$string = _Json_wrap;
var $author$project$Practice$command = F2(
	function (kind, fields) {
		return $author$project$Practice$bandOut(
			$elm$json$Json$Encode$object(
				A2(
					$elm$core$List$cons,
					_Utils_Tuple2(
						'type',
						$elm$json$Json$Encode$string(kind)),
					fields)));
	});
var $elm$json$Json$Encode$float = _Json_wrap;
var $elm$json$Json$Encode$int = _Json_wrap;
var $elm$json$Json$Encode$list = F2(
	function (func, entries) {
		return _Json_wrap(
			A3(
				$elm$core$List$foldl,
				_Json_addEntry(func),
				_Json_emptyArray(0),
				entries));
	});
var $author$project$Practice$encodeBand = function (model) {
	var fader = function (c) {
		return $elm$json$Json$Encode$float(
			A2($author$project$Practice$level, c, model.ah) / 100);
	};
	return $elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'style',
				$elm$json$Json$Encode$string(
					$author$project$Practice$styleInfo(model.F).an)),
				_Utils_Tuple2(
				'bpm',
				$elm$json$Json$Encode$int(model.A)),
				_Utils_Tuple2(
				'feel',
				$elm$json$Json$Encode$int(model.u)),
				_Utils_Tuple2(
				'bars',
				A2(
					$elm$json$Json$Encode$list,
					function (b) {
						return $elm$json$Json$Encode$object(
							_List_fromArray(
								[
									_Utils_Tuple2(
									'root',
									$elm$json$Json$Encode$int(b.d)),
									_Utils_Tuple2(
									'q',
									$elm$json$Json$Encode$string(
										$author$project$Practice$qualInfo(b.h).an))
								]));
					},
					model.g)),
				_Utils_Tuple2(
				'mix',
				$elm$json$Json$Encode$object(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'drums',
							fader(0)),
							_Utils_Tuple2(
							'bass',
							fader(1)),
							_Utils_Tuple2(
							'keys',
							fader(2)),
							_Utils_Tuple2(
							'guitar',
							fader(3)),
							_Utils_Tuple2(
							'master',
							fader(4))
						])))
			]));
};
var $author$project$Practice$tellBand = F2(
	function (before, after) {
		var heardBy = function (m) {
			return _Utils_Tuple3(
				m.F,
				_Utils_Tuple3(m.A, m.u, m.bk),
				_Utils_Tuple3(m.N, m.g, m.ah));
		};
		return (!_Utils_eq(
			heardBy(after),
			heardBy(before))) ? A2(
			$author$project$Practice$command,
			'state',
			_List_fromArray(
				[
					_Utils_Tuple2(
					'band',
					$author$project$Practice$encodeBand(after))
				])) : $elm$core$Platform$Cmd$none;
	});
var $author$project$Practice$getAt = F2(
	function (i, list) {
		return (i < 0) ? $elm$core$Maybe$Nothing : $elm$core$List$head(
			A2($elm$core$List$drop, i, list));
	});
var $author$project$Practice$keySlug = function (pc) {
	return A2(
		$elm$core$Maybe$withDefault,
		'C',
		A2(
			$author$project$Practice$getAt,
			A2($elm$core$Basics$modBy, 12, pc),
			_List_fromArray(
				['C', 'Cs', 'D', 'Ds', 'E', 'F', 'Fs', 'G', 'Gs', 'A', 'As', 'B'])));
};
var $author$project$Practice$chordSlug = function (b) {
	return _Utils_ap(
		$author$project$Practice$keySlug(b.d),
		(!b.h) ? '' : A3(
			$elm$core$String$replace,
			'#',
			's',
			$author$project$Practice$qualInfo(b.h).an));
};
var $author$project$Practice$toQuery = function (model) {
	var when = F2(
		function (cond, pair) {
			return cond ? _List_fromArray(
				[pair]) : _List_Nil;
		});
	var info = $author$project$Practice$styleInfo(model.F);
	return _Utils_ap(
		A2(
			when,
			model.F !== 2,
			_Utils_Tuple2('band', info.an)),
		_Utils_ap(
			A2(
				when,
				!_Utils_eq(model.A, info.A),
				_Utils_Tuple2(
					'bpm',
					$elm$core$String$fromInt(model.A))),
			_Utils_ap(
				A2(
					when,
					(model.F !== 2) && (!_Utils_eq(model.u, info.u)),
					_Utils_Tuple2(
						'feel',
						$elm$core$String$fromInt(model.u))),
				_Utils_ap(
					A2(
						when,
						!(!model.bk),
						_Utils_Tuple2(
							'key',
							$author$project$Practice$keySlug(model.bk))),
					_Utils_ap(
						A2(
							when,
							!_Utils_eq(
								model.N,
								$author$project$Practice$FromPreset($author$project$Practice$defaultPreset)),
							_Utils_Tuple2(
								'chart',
								function () {
									var _v0 = model.N;
									if (!_v0.$) {
										var id = _v0.a;
										return id;
									} else {
										return A2(
											$elm$core$String$join,
											'-',
											A2($elm$core$List$map, $author$project$Practice$chordSlug, model.g));
									}
								}())),
						_Utils_ap(
							A2(
								when,
								model.D,
								_Utils_Tuple2('more', '1')),
							A2(
								when,
								!_Utils_eq(model.ah, $author$project$Practice$defaultMix),
								_Utils_Tuple2(
									'mix',
									A2(
										$elm$core$String$join,
										'-',
										A2(
											$elm$core$List$map,
											function (_v1) {
												var c = _v1.a;
												return $elm$core$String$fromInt(
													A2($author$project$Practice$level, c, model.ah));
											},
											$author$project$Practice$channels))))))))));
};
var $author$project$Practice$applyQuery = F2(
	function (query, model) {
		var ours = A2(
			$elm$core$List$filter,
			function (_v0) {
				var k = _v0.a;
				return A2($elm$core$List$member, k, $author$project$Practice$queryKeys);
			},
			query);
		if (_Utils_eq(
			$elm$core$List$sort(ours),
			$elm$core$List$sort(
				$author$project$Practice$toQuery(model)))) {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		} else {
			var next = A2($author$project$Practice$fromQuery, query, model);
			return _Utils_Tuple2(
				next,
				A2($author$project$Practice$tellBand, model, next));
		}
	});
var $author$project$Practice$changesUrl = F3(
	function (msg, before, after) {
		switch (msg.$) {
			case 2:
				return false;
			case 3:
				return false;
			case 16:
				return false;
			case 20:
				return true;
			default:
				return !_Utils_eq(
					$author$project$Practice$toQuery(before),
					$author$project$Practice$toQuery(after));
		}
	});
var $elm$core$List$takeReverse = F3(
	function (n, list, kept) {
		takeReverse:
		while (true) {
			if (n <= 0) {
				return kept;
			} else {
				if (!list.b) {
					return kept;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs,
						$temp$kept = A2($elm$core$List$cons, x, kept);
					n = $temp$n;
					list = $temp$list;
					kept = $temp$kept;
					continue takeReverse;
				}
			}
		}
	});
var $elm$core$List$takeTailRec = F2(
	function (n, list) {
		return $elm$core$List$reverse(
			A3($elm$core$List$takeReverse, n, list, _List_Nil));
	});
var $elm$core$List$takeFast = F3(
	function (ctr, n, list) {
		if (n <= 0) {
			return _List_Nil;
		} else {
			var _v0 = _Utils_Tuple2(n, list);
			_v0$1:
			while (true) {
				_v0$5:
				while (true) {
					if (!_v0.b.b) {
						return list;
					} else {
						if (_v0.b.b.b) {
							switch (_v0.a) {
								case 1:
									break _v0$1;
								case 2:
									var _v2 = _v0.b;
									var x = _v2.a;
									var _v3 = _v2.b;
									var y = _v3.a;
									return _List_fromArray(
										[x, y]);
								case 3:
									if (_v0.b.b.b.b) {
										var _v4 = _v0.b;
										var x = _v4.a;
										var _v5 = _v4.b;
										var y = _v5.a;
										var _v6 = _v5.b;
										var z = _v6.a;
										return _List_fromArray(
											[x, y, z]);
									} else {
										break _v0$5;
									}
								default:
									if (_v0.b.b.b.b && _v0.b.b.b.b.b) {
										var _v7 = _v0.b;
										var x = _v7.a;
										var _v8 = _v7.b;
										var y = _v8.a;
										var _v9 = _v8.b;
										var z = _v9.a;
										var _v10 = _v9.b;
										var w = _v10.a;
										var tl = _v10.b;
										return (ctr > 1000) ? A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A2($elm$core$List$takeTailRec, n - 4, tl))))) : A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A3($elm$core$List$takeFast, ctr + 1, n - 4, tl)))));
									} else {
										break _v0$5;
									}
							}
						} else {
							if (_v0.a === 1) {
								break _v0$1;
							} else {
								break _v0$5;
							}
						}
					}
				}
				return list;
			}
			var _v1 = _v0.b;
			var x = _v1.a;
			return _List_fromArray(
				[x]);
		}
	});
var $elm$core$List$take = F2(
	function (n, list) {
		return A3($elm$core$List$takeFast, 0, n, list);
	});
var $author$project$Main$insertAt = F3(
	function (i, x, xs) {
		return _Utils_ap(
			A2($elm$core$List$take, i, xs),
			A2(
				$elm$core$List$cons,
				x,
				A2($elm$core$List$drop, i, xs)));
	});
var $author$project$Main$isCustom = function (t) {
	return _Utils_eq(t.r, $author$project$Main$customName);
};
var $elm$browser$Browser$Navigation$load = _Browser_load;
var $elm$core$Platform$Cmd$map = _Platform_map;
var $author$project$Main$mapActive = F2(
	function (f, model) {
		var i = A2($author$project$Main$clampIndex, model.e, model.j);
		return A2(
			$elm$core$List$indexedMap,
			F2(
				function (j, neck) {
					return _Utils_eq(j, i) ? f(neck) : neck;
				}),
			model.e);
	});
var $elm$core$Tuple$mapSecond = F2(
	function (func, _v0) {
		var x = _v0.a;
		var y = _v0.b;
		return _Utils_Tuple2(
			x,
			func(y));
	});
var $author$project$Main$openString = F2(
	function (tuning, s) {
		return A2(
			$elm$core$Maybe$withDefault,
			0,
			$elm$core$List$head(
				A2($elm$core$List$drop, s - 1, tuning.i)));
	});
var $author$project$Main$ascendingStep = F2(
	function (tuning, s) {
		var d = A2(
			$elm$core$Basics$modBy,
			12,
			A2($author$project$Main$openString, tuning, s) - A2($author$project$Main$openString, tuning, s + 1));
		return (!d) ? 12 : d;
	});
var $author$project$Main$openAbs = F2(
	function (tuning, s) {
		return A3(
			$elm$core$List$foldl,
			F2(
				function (str, acc) {
					return acc + A2($author$project$Main$ascendingStep, tuning, str);
				}),
			A2(
				$author$project$Main$openString,
				tuning,
				$author$project$Main$stringCount(tuning)),
			A2(
				$elm$core$List$range,
				s,
				$author$project$Main$stringCount(tuning) - 1));
	});
var $author$project$Main$referenceMidi = function (s) {
	return (s <= 6) ? A2(
		$elm$core$Maybe$withDefault,
		40,
		$elm$core$List$head(
			A2(
				$elm$core$List$drop,
				s - 1,
				_List_fromArray(
					[64, 59, 55, 50, 45, 40])))) : (40 - (5 * (s - 6)));
};
var $author$project$Main$midiAt = F3(
	function (tuning, s, f) {
		var n = $author$project$Main$stringCount(tuning);
		var low = ($author$project$Main$referenceMidi(n) + A2(
			$elm$core$Basics$modBy,
			12,
			(A2($author$project$Main$openString, tuning, n) - $author$project$Main$referenceOpen(n)) + 6)) - 6;
		return ((low + A2($author$project$Main$openAbs, tuning, s)) - A2($author$project$Main$openString, tuning, n)) + f;
	});
var $author$project$Main$moveItem = F3(
	function (from, to, xs) {
		var _v0 = $elm$core$List$head(
			A2($elm$core$List$drop, from, xs));
		if (_v0.$ === 1) {
			return xs;
		} else {
			var x = _v0.a;
			return A3(
				$author$project$Main$insertAt,
				to,
				x,
				_Utils_ap(
					A2($elm$core$List$take, from, xs),
					A2($elm$core$List$drop, from + 1, xs)));
		}
	});
var $author$project$Main$noteAt = F3(
	function (tuning, s, f) {
		return A2(
			$elm$core$Basics$modBy,
			12,
			A2($author$project$Main$openString, tuning, s) + f);
	});
var $author$project$Main$playNote = _Platform_outgoingPort('playNote', $elm$json$Json$Encode$int);
var $elm$browser$Browser$Navigation$pushUrl = _Browser_pushUrl;
var $elm$json$Json$Encode$null = _Json_encodeNull;
var $author$project$Main$releaseWakeLock = _Platform_outgoingPort(
	'releaseWakeLock',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Main$requestWakeLock = _Platform_outgoingPort(
	'requestWakeLock',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Main$nextLowString = function (strings) {
	var _v0 = $elm$core$List$reverse(strings);
	if (_v0.b) {
		if (_v0.b.b) {
			var low = _v0.a;
			var _v1 = _v0.b;
			var next = _v1.a;
			var step = A2($elm$core$Basics$modBy, 12, next - low);
			return A2(
				$elm$core$Basics$modBy,
				12,
				low - (((step >= 1) && (step <= 5)) ? step : 5));
		} else {
			var only = _v0.a;
			return A2($elm$core$Basics$modBy, 12, only - 5);
		}
	} else {
		return 4;
	}
};
var $author$project$Main$tuningsFor = function (n) {
	return (n === 6) ? $author$project$Main$tunings : _Utils_ap(
		_List_fromArray(
			[
				$author$project$Main$standardFor(n)
			]),
		_Utils_ap(
			A2(
				$elm$core$List$filter,
				function (t) {
					return _Utils_eq(
						$author$project$Main$stringCount(t),
						n);
				},
				$author$project$Main$extendedTunings),
			_List_fromArray(
				[
					$author$project$Main$fourthsFor(n),
					$author$project$Main$thirdsFor(n)
				])));
};
var $author$project$Main$resizeTuning = F2(
	function (n, tuning) {
		var target = A3($elm$core$Basics$clamp, 1, $author$project$Main$maxStrings, n);
		var grow = function (notes) {
			grow:
			while (true) {
				if (_Utils_cmp(
					$elm$core$List$length(notes),
					target) > -1) {
					return notes;
				} else {
					var $temp$notes = _Utils_ap(
						notes,
						_List_fromArray(
							[
								$author$project$Main$nextLowString(notes)
							]));
					notes = $temp$notes;
					continue grow;
				}
			}
		};
		var strings = grow(
			A2($elm$core$List$take, target, tuning.i));
		if ($author$project$Main$isCustom(tuning)) {
			return $author$project$Main$customFrom(strings);
		} else {
			var _v0 = A2(
				$elm$core$List$filter,
				function (t) {
					return _Utils_eq(t.i, strings);
				},
				$author$project$Main$tuningsFor(
					$elm$core$List$length(strings)));
			if (_v0.b) {
				var named = _v0.a;
				return named;
			} else {
				return $author$project$Main$customFrom(strings);
			}
		}
	});
var $elm$core$Basics$round = _Basics_round;
var $elm$core$String$concat = function (strings) {
	return A2($elm$core$String$join, '', strings);
};
var $author$project$Main$hasStringSet = function (neck) {
	return $author$project$Main$isTriad(neck.a) && (!_Utils_eq(neck.z, $author$project$Main$AllStrings));
};
var $author$project$Main$intervalDigit = function (i) {
	return A3($elm$core$String$slice, i, i + 1, '0123456789ab');
};
var $author$project$Main$diagonalSlug = function (base) {
	switch (base.$) {
		case 0:
			return 'diagonal-major-pent';
		case 1:
			return 'diagonal-pent';
		case 10:
			return 'diagonal-blues';
		case 3:
			return 'diagonal-major';
		case 8:
			return 'diagonal-minor';
		default:
			return 'diagonal-' + $author$project$Main$scaleSlug(base);
	}
};
var $author$project$Main$scaleSlug = function (s) {
	switch (s.$) {
		case 0:
			return 'major-pent';
		case 1:
			return 'minor-pent';
		case 2:
			return 'major-blues';
		case 3:
			return 'ionian';
		case 8:
			return 'aeolian';
		case 4:
			return 'dorian';
		case 7:
			return 'mixolydian';
		case 5:
			return 'phrygian';
		case 6:
			return 'lydian';
		case 9:
			return 'locrian';
		case 10:
			return 'blues';
		case 11:
			return 'dominant-pent';
		case 12:
			return 'minor-6-pent';
		case 13:
			return 'harmonic-major';
		case 14:
			return 'harmonic-minor';
		case 15:
			return 'ukrainian-dorian';
		case 16:
			return 'phrygian-dominant';
		case 17:
			return 'melodic-major';
		case 18:
			return 'melodic-minor';
		case 19:
			return 'dorian-b2';
		case 20:
			return 'lydian-augmented';
		case 21:
			return 'lydian-dominant';
		case 22:
			return 'locrian-nat2';
		case 23:
			return 'altered';
		case 24:
			return 'bebop-dominant';
		case 25:
			return 'bebop-major';
		case 26:
			return 'bebop-minor';
		case 27:
			return 'dim-half-whole';
		case 28:
			return 'dim-whole-half';
		case 29:
			return 'whole-tone';
		case 30:
			return 'double-harmonic';
		case 31:
			return 'hungarian-minor';
		case 32:
			return 'hirajoshi';
		case 33:
			return 'in-sen';
		case 34:
			return 'all-notes-major';
		case 35:
			return 'all-notes-minor';
		case 36:
			return 'blank';
		case 37:
			return 'triad-major';
		case 38:
			return 'triad-minor';
		case 39:
			return 'triad-dim';
		case 40:
			return 'triad-aug';
		case 41:
			return 'triad-sus2';
		case 42:
			return 'triad-sus4';
		case 43:
			return 'chord-major';
		case 44:
			return 'chord-minor';
		case 45:
			return 'chord-7';
		case 46:
			return 'chord-maj7';
		case 47:
			return 'chord-m7';
		case 48:
			return 'chord-5';
		case 49:
			return 'chord-5-inv';
		case 50:
			return 'chord-b5';
		case 51:
			return 'chord-5-full';
		case 52:
			return 'chord-5add9';
		case 53:
			return 'chord-4ths';
		case 54:
			return 'chord-6ths';
		case 55:
			return 'chord-octave';
		case 56:
			return 'arp-maj7';
		case 57:
			return 'arp-7';
		case 58:
			return 'arp-m7';
		case 59:
			return 'arp-m7b5';
		case 60:
			return 'arp-dim7';
		case 61:
			var base = s.a;
			return $author$project$Main$diagonalSlug(base);
		case 62:
			var base = s.a;
			return 'plain-' + $author$project$Main$scaleSlug(base);
		default:
			var base = s.a;
			var intervals = s.b;
			return $author$project$Main$scaleSlug(base) + ('_' + $elm$core$String$concat(
				A2($elm$core$List$map, $author$project$Main$intervalDigit, intervals)));
	}
};
var $author$project$Main$dedupeInts = function (xs) {
	return A3(
		$elm$core$List$foldr,
		F2(
			function (x, acc) {
				return A2($elm$core$List$member, x, acc) ? acc : A2($elm$core$List$cons, x, acc);
			}),
		_List_Nil,
		$elm$core$List$sort(
			A2(
				$elm$core$List$map,
				$elm$core$Basics$modBy(12),
				xs)));
};
var $author$project$Main$hasDegreeChords = function (scale) {
	return (!$author$project$Main$tabOf(scale)) && ($elm$core$List$length(
		$author$project$Main$dedupeInts(
			$author$project$Main$scaleIntervals(scale))) === 7);
};
var $author$project$Main$shownDegree = function (neck) {
	return $author$project$Main$hasDegreeChords(neck.a) ? neck.O : $elm$core$Maybe$Nothing;
};
var $author$project$Main$stringSetSlug = function (set) {
	if (!set.$) {
		return 'all';
	} else {
		var t = set.a;
		return A2(
			$elm$core$String$join,
			'-',
			A2(
				$elm$core$List$map,
				$elm$core$String$fromInt,
				_List_fromArray(
					[t, t + 1, t + 2])));
	}
};
var $author$project$Main$triadStrings = function (neck) {
	return $author$project$Main$hasStringSet(neck) ? ('.' + $author$project$Main$stringSetSlug(neck.z)) : '';
};
var $author$project$Main$neckSlug = function (neck) {
	return $author$project$Main$rootSlug(neck.d) + ('.' + ($author$project$Main$scaleSlug(neck.a) + ($author$project$Main$triadStrings(neck) + function () {
		var _v0 = $author$project$Main$shownDegree(neck);
		if (!_v0.$) {
			var d = _v0.a;
			return '.d' + $elm$core$String$fromInt(d + 1);
		} else {
			return '';
		}
	}())));
};
var $author$project$Main$pickerTabSlug = function (tab) {
	switch (tab) {
		case 0:
			return 'scales';
		case 1:
			return 'chords';
		case 2:
			return 'chord-tones';
		default:
			return 'notes';
	}
};
var $author$project$Main$modelUrl = function (model) {
	var base = function () {
		var _v5 = model.e;
		if (_v5.b && (!_v5.b.b)) {
			var neck = _v5.a;
			return '?root=' + ($author$project$Main$rootSlug(neck.d) + ('&scale=' + ($author$project$Main$scaleSlug(neck.a) + (($author$project$Main$hasStringSet(neck) ? ('&strings=' + $author$project$Main$stringSetSlug(neck.z)) : '') + function () {
				var _v6 = $author$project$Main$shownDegree(neck);
				if (!_v6.$) {
					var d = _v6.a;
					return '&degree=' + $elm$core$String$fromInt(d + 1);
				} else {
					return '';
				}
			}()))));
		} else {
			var necks = _v5;
			return '?necks=' + (A2(
				$elm$core$String$join,
				',',
				A2($elm$core$List$map, $author$project$Main$neckSlug, necks)) + ((!model.j) ? '' : ('&active=' + $elm$core$String$fromInt(model.j))));
		}
	}();
	var withTuning = _Utils_eq(model.b.m, $author$project$Main$standardTuning.m) ? base : (base + ('&tuning=' + model.b.m));
	var withFocus = function () {
		var _v3 = model.v;
		if (_v3.$ === 1) {
			return withTuning;
		} else {
			var _v4 = _v3.a;
			var lo = _v4.a;
			var hi = _v4.b;
			return withTuning + ('&focus=' + ($elm$core$String$fromInt(lo) + ('-' + $elm$core$String$fromInt(hi))));
		}
	}();
	var withString = function () {
		var _v2 = model.y;
		if (_v2.$ === 1) {
			return withFocus;
		} else {
			var s = _v2.a;
			return withFocus + ('&string=' + $elm$core$String$fromInt(s));
		}
	}();
	var withMono = function () {
		var _v1 = model.s;
		switch (_v1) {
			case 0:
				return withString;
			case 1:
				return withString + '&mono=1';
			default:
				return withString + '&shading=off';
		}
	}();
	var withDegrees = model.J ? (withMono + '&degrees=1') : withMono;
	var withColumns = model.W ? (withDegrees + '&cols=2') : withDegrees;
	var withOptions = _Utils_eq(
		model.I,
		A2($author$project$Main$optionsByDefault, model.S, model.k)) ? withColumns : (model.I ? (withColumns + '&options=1') : (withColumns + '&options=0'));
	var withPractice = model.k ? (withOptions + '&practice=1') : withOptions;
	var withTab = (model.P && (!_Utils_eq(
		model.H,
		$author$project$Main$tabOf(
			$author$project$Main$activeNeck(model).a)))) ? (withPractice + ('&tab=' + $author$project$Main$pickerTabSlug(model.H))) : withPractice;
	return _Utils_ap(
		withTab,
		$elm$core$String$concat(
			A2(
				$elm$core$List$map,
				function (_v0) {
					var k = _v0.a;
					var v = _v0.b;
					return '&' + (k + ('=' + v));
				},
				$author$project$Practice$toQuery(model.aa))));
};
var $elm$browser$Browser$Navigation$replaceUrl = _Browser_replaceUrl;
var $author$project$Main$sync = function (model) {
	return _Utils_Tuple2(
		model,
		A2(
			$elm$browser$Browser$Navigation$replaceUrl,
			model.bk,
			$author$project$Main$modelUrl(model)));
};
var $elm$url$Url$addPort = F2(
	function (maybePort, starter) {
		if (maybePort.$ === 1) {
			return starter;
		} else {
			var port_ = maybePort.a;
			return starter + (':' + $elm$core$String$fromInt(port_));
		}
	});
var $elm$url$Url$addPrefixed = F3(
	function (prefix, maybeSegment, starter) {
		if (maybeSegment.$ === 1) {
			return starter;
		} else {
			var segment = maybeSegment.a;
			return _Utils_ap(
				starter,
				_Utils_ap(prefix, segment));
		}
	});
var $elm$url$Url$toString = function (url) {
	var http = function () {
		var _v0 = url.cf;
		if (!_v0) {
			return 'http://';
		} else {
			return 'https://';
		}
	}();
	return A3(
		$elm$url$Url$addPrefixed,
		'#',
		url.bW,
		A3(
			$elm$url$Url$addPrefixed,
			'?',
			url.a9,
			_Utils_ap(
				A2(
					$elm$url$Url$addPort,
					url.cc,
					_Utils_ap(http, url.b0)),
				url.ca)));
};
var $author$project$Main$toggleIntervalShaped = F2(
	function (interval, scale) {
		var intervals = $author$project$Main$scaleIntervals(scale);
		return A2(
			$author$project$Main$customScale,
			$author$project$Main$baseScale(scale),
			A2($elm$core$List$member, interval, intervals) ? A2(
				$elm$core$List$filter,
				$elm$core$Basics$neq(interval),
				intervals) : A2($elm$core$List$cons, interval, intervals));
	});
var $author$project$Main$toggleInterval = F2(
	function (interval, scale) {
		if (scale.$ === 62) {
			var inner = scale.a;
			return $author$project$Main$Plain(
				A2($author$project$Main$toggleInterval, interval, inner));
		} else {
			return A2($author$project$Main$toggleIntervalShaped, interval, scale);
		}
	});
var $elm$core$Tuple$mapFirst = F2(
	function (func, _v0) {
		var x = _v0.a;
		var y = _v0.b;
		return _Utils_Tuple2(
			func(x),
			y);
	});
var $author$project$Practice$currentBarAt = F2(
	function (i, model) {
		return A2(
			$elm$core$Maybe$withDefault,
			{h: 0, d: model.bk},
			A2($author$project$Practice$getAt, i, model.g));
	});
var $author$project$Practice$openMoreIfNeeded = function (model) {
	return $author$project$Practice$qualInfo(
		A2($author$project$Practice$currentBarAt, model.Q, model).h).aO ? model : _Utils_update(
		model,
		{D: true});
};
var $author$project$Practice$MissExpired = function (a) {
	return {$: 19, a: a};
};
var $author$project$Practice$Outside = 3;
var $elm$json$Json$Decode$decodeValue = _Json_run;
var $author$project$Practice$BlueNote = 2;
var $author$project$Practice$ChordTone = 0;
var $author$project$Practice$InKey = 1;
var $author$project$Practice$toneName = F2(
	function (f, d) {
		var names = function () {
			switch (f) {
				case 0:
					return _List_fromArray(
						[
							_Utils_Tuple2(0, 'R'),
							_Utils_Tuple2(4, '3'),
							_Utils_Tuple2(7, '5'),
							_Utils_Tuple2(11, '7'),
							_Utils_Tuple2(9, '6'),
							_Utils_Tuple2(2, '9')
						]);
				case 2:
					return _List_fromArray(
						[
							_Utils_Tuple2(0, 'R'),
							_Utils_Tuple2(4, '3'),
							_Utils_Tuple2(7, '5'),
							_Utils_Tuple2(10, '♭7'),
							_Utils_Tuple2(2, '9'),
							_Utils_Tuple2(9, '13'),
							_Utils_Tuple2(3, '♯9'),
							_Utils_Tuple2(1, '♭9')
						]);
				case 1:
					return _List_fromArray(
						[
							_Utils_Tuple2(0, 'R'),
							_Utils_Tuple2(3, '♭3'),
							_Utils_Tuple2(7, '5'),
							_Utils_Tuple2(10, '♭7'),
							_Utils_Tuple2(9, '6'),
							_Utils_Tuple2(2, '9')
						]);
				default:
					return _List_fromArray(
						[
							_Utils_Tuple2(0, 'R'),
							_Utils_Tuple2(3, '♭3'),
							_Utils_Tuple2(6, '♭5'),
							_Utils_Tuple2(9, '°7')
						]);
			}
		}();
		return A2(
			$elm$core$Maybe$withDefault,
			'',
			A2(
				$elm$core$Dict$get,
				d,
				$elm$core$Dict$fromList(names)));
	});
var $author$project$Practice$chordTones = function (bar) {
	var info = $author$project$Practice$qualInfo(bar.h);
	var offsets = A2(
		$elm$core$List$cons,
		0,
		_Utils_ap(
			(info.au === 3) ? _List_Nil : _List_fromArray(
				[7]),
			A2(
				$elm$core$List$map,
				$elm$core$Basics$modBy(12),
				info.cs)));
	return $elm$core$Dict$fromList(
		A2(
			$elm$core$List$map,
			function (d) {
				return _Utils_Tuple2(
					A2($elm$core$Basics$modBy, 12, bar.d + d),
					A2($author$project$Practice$toneName, info.au, d));
			},
			offsets));
};
var $author$project$Practice$currentIndex = function (model) {
	var _v0 = _Utils_Tuple2(model._, model.az);
	if (_v0.a && (!_v0.b.$)) {
		var ph = _v0.b.a;
		return A2(
			$elm$core$Basics$modBy,
			A2(
				$elm$core$Basics$max,
				1,
				$elm$core$List$length(model.g)),
			ph.bt);
	} else {
		return model.Q;
	}
};
var $author$project$Practice$currentBar = function (model) {
	return A2(
		$elm$core$Maybe$withDefault,
		{h: 2, d: model.bk},
		A2(
			$author$project$Practice$getAt,
			$author$project$Practice$currentIndex(model),
			model.g));
};
var $elm$core$Dict$member = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$get, key, dict);
		if (!_v0.$) {
			return true;
		} else {
			return false;
		}
	});
var $author$project$Practice$roleOf = F2(
	function (model, pc) {
		var k = model.bk;
		var minorKey = A2(
			$elm$core$List$any,
			function (b) {
				return _Utils_eq(b.d, k) && ($author$project$Practice$fam(b.h) === 1);
			},
			model.g);
		var scale = minorKey ? _List_fromArray(
			[0, 2, 3, 5, 7, 8, 10, 11]) : _List_fromArray(
			[0, 2, 4, 5, 7, 9, 11]);
		var degree = A2($elm$core$Basics$modBy, 12, pc - k);
		var blue = (model.F === 2) ? _List_Nil : (minorKey ? _List_fromArray(
			[6]) : _List_fromArray(
			[3, 6, 10]));
		return A2(
			$elm$core$Dict$member,
			pc,
			$author$project$Practice$chordTones(
				$author$project$Practice$currentBar(model))) ? 0 : (A2($elm$core$List$member, degree, scale) ? 1 : (A2($elm$core$List$member, degree, blue) ? 2 : 3));
	});
var $elm$core$Process$sleep = _Process_sleep;
var $elm$core$Result$toMaybe = function (result) {
	if (!result.$) {
		var v = result.a;
		return $elm$core$Maybe$Just(v);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$Result$withDefault = F2(
	function (def, result) {
		if (!result.$) {
			var a = result.a;
			return a;
		} else {
			return def;
		}
	});
var $author$project$Practice$fromBand = F2(
	function (value, model) {
		var field = F2(
			function (name, dec) {
				return A2(
					$elm$json$Json$Decode$decodeValue,
					A2($elm$json$Json$Decode$field, name, dec),
					value);
			});
		var _v0 = A2(field, 'type', $elm$json$Json$Decode$string);
		_v0$4:
		while (true) {
			if (!_v0.$) {
				switch (_v0.a) {
					case 'playing':
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									az: $elm$core$Maybe$Nothing,
									_: A2(
										$elm$core$Result$withDefault,
										false,
										A2(field, 'on', $elm$json$Json$Decode$bool))
								}),
							$elm$core$Platform$Cmd$none);
					case 'beat':
						var _v1 = _Utils_Tuple2(
							A2(field, 'bar', $elm$json$Json$Decode$int),
							A2(field, 'beat', $elm$json$Json$Decode$int));
						if ((!_v1.a.$) && (!_v1.b.$)) {
							var bar = _v1.a.a;
							var beat = _v1.b.a;
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										az: $elm$core$Maybe$Just(
											{bt: bar, bg: beat})
									}),
								$elm$core$Platform$Cmd$none);
						} else {
							return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
						}
					case 'ear':
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									aP: A2(
										$elm$core$Result$withDefault,
										'',
										A2(field, 'message', $elm$json$Json$Decode$string)),
									ag: A2(
										$elm$core$Result$withDefault,
										false,
										A2(field, 'on', $elm$json$Json$Decode$bool))
								}),
							$elm$core$Platform$Cmd$none);
					case 'heard':
						var wasOut = _Utils_eq(
							A2(
								$elm$core$Maybe$map,
								$author$project$Practice$roleOf(model),
								model.av),
							$elm$core$Maybe$Just(3));
						var heard = A2(
							$elm$core$Maybe$andThen,
							function (pc) {
								return (pc < 0) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(pc);
							},
							$elm$core$Result$toMaybe(
								A2(field, 'pc', $elm$json$Json$Decode$int)));
						var isOut = _Utils_eq(
							A2(
								$elm$core$Maybe$map,
								$author$project$Practice$roleOf(model),
								heard),
							$elm$core$Maybe$Just(3));
						return (wasOut && (!isOut)) ? _Utils_Tuple2(
							_Utils_update(
								model,
								{av: heard, a6: true, aU: model.aU + 1}),
							A2(
								$elm$core$Task$perform,
								function (_v2) {
									return $author$project$Practice$MissExpired(model.aU + 1);
								},
								$elm$core$Process$sleep(150))) : _Utils_Tuple2(
							_Utils_update(
								model,
								{av: heard}),
							$elm$core$Platform$Cmd$none);
					default:
						break _v0$4;
				}
			} else {
				break _v0$4;
			}
		}
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	});
var $author$project$Practice$Generated = {$: 2};
var $elm$core$Array$fromListHelp = F3(
	function (list, nodeList, nodeListSize) {
		fromListHelp:
		while (true) {
			var _v0 = A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, list);
			var jsArray = _v0.a;
			var remainingItems = _v0.b;
			if (_Utils_cmp(
				$elm$core$Elm$JsArray$length(jsArray),
				$elm$core$Array$branchFactor) < 0) {
				return A2(
					$elm$core$Array$builderToArray,
					true,
					{E: nodeList, w: nodeListSize, C: jsArray});
			} else {
				var $temp$list = remainingItems,
					$temp$nodeList = A2(
					$elm$core$List$cons,
					$elm$core$Array$Leaf(jsArray),
					nodeList),
					$temp$nodeListSize = nodeListSize + 1;
				list = $temp$list;
				nodeList = $temp$nodeList;
				nodeListSize = $temp$nodeListSize;
				continue fromListHelp;
			}
		}
	});
var $elm$core$Array$fromList = function (list) {
	if (!list.b) {
		return $elm$core$Array$empty;
	} else {
		return A3($elm$core$Array$fromListHelp, list, _List_Nil, 0);
	}
};
var $elm$core$Bitwise$and = _Bitwise_and;
var $elm$core$Array$bitMask = 4294967295 >>> (32 - $elm$core$Array$shiftStep);
var $elm$core$Elm$JsArray$unsafeGet = _JsArray_unsafeGet;
var $elm$core$Array$getHelp = F3(
	function (shift, index, tree) {
		getHelp:
		while (true) {
			var pos = $elm$core$Array$bitMask & (index >>> shift);
			var _v0 = A2($elm$core$Elm$JsArray$unsafeGet, pos, tree);
			if (!_v0.$) {
				var subTree = _v0.a;
				var $temp$shift = shift - $elm$core$Array$shiftStep,
					$temp$index = index,
					$temp$tree = subTree;
				shift = $temp$shift;
				index = $temp$index;
				tree = $temp$tree;
				continue getHelp;
			} else {
				var values = _v0.a;
				return A2($elm$core$Elm$JsArray$unsafeGet, $elm$core$Array$bitMask & index, values);
			}
		}
	});
var $elm$core$Bitwise$shiftLeftBy = _Bitwise_shiftLeftBy;
var $elm$core$Array$tailIndex = function (len) {
	return (len >>> 5) << 5;
};
var $elm$core$Array$get = F2(
	function (index, _v0) {
		var len = _v0.a;
		var startShift = _v0.b;
		var tree = _v0.c;
		var tail = _v0.d;
		return ((index < 0) || (_Utils_cmp(index, len) > -1)) ? $elm$core$Maybe$Nothing : ((_Utils_cmp(
			index,
			$elm$core$Array$tailIndex(len)) > -1) ? $elm$core$Maybe$Just(
			A2($elm$core$Elm$JsArray$unsafeGet, $elm$core$Array$bitMask & index, tail)) : $elm$core$Maybe$Just(
			A3($elm$core$Array$getHelp, startShift, index, tree)));
	});
var $elm$core$Set$Set_elm_builtin = $elm$core$Basics$identity;
var $elm$core$Set$insert = F2(
	function (key, _v0) {
		var dict = _v0;
		return A3($elm$core$Dict$insert, key, 0, dict);
	});
var $author$project$Practice$insertMaybe = F2(
	function (m, set) {
		if (!m.$) {
			var x = m.a;
			return A2($elm$core$Set$insert, x, set);
		} else {
			return set;
		}
	});
var $elm$core$Basics$min = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) < 0) ? x : y;
	});
var $elm$core$Basics$pow = _Basics_pow;
var $elm$random$Random$Generator = $elm$core$Basics$identity;
var $elm$core$Basics$abs = function (n) {
	return (n < 0) ? (-n) : n;
};
var $elm$core$Bitwise$xor = _Bitwise_xor;
var $elm$random$Random$peel = function (_v0) {
	var state = _v0.a;
	var word = (state ^ (state >>> ((state >>> 28) + 4))) * 277803737;
	return ((word >>> 22) ^ word) >>> 0;
};
var $elm$random$Random$float = F2(
	function (a, b) {
		return function (seed0) {
			var seed1 = $elm$random$Random$next(seed0);
			var range = $elm$core$Basics$abs(b - a);
			var n1 = $elm$random$Random$peel(seed1);
			var n0 = $elm$random$Random$peel(seed0);
			var lo = (134217727 & n1) * 1.0;
			var hi = (67108863 & n0) * 1.0;
			var val = ((hi * 134217728.0) + lo) / 9007199254740992.0;
			var scaled = (val * range) + a;
			return _Utils_Tuple2(
				scaled,
				$elm$random$Random$next(seed1));
		};
	});
var $elm$random$Random$step = F2(
	function (_v0, seed) {
		var generator = _v0;
		return generator(seed);
	});
var $author$project$Practice$roll = $elm$random$Random$step(
	A2($elm$random$Random$float, 0, 1));
var $author$project$Practice$leanFrom = F3(
	function (list, fallback, seed) {
		var n = $elm$core$List$length(list);
		var _v0 = $author$project$Practice$roll(seed);
		var r = _v0.a;
		var s = _v0.b;
		return _Utils_Tuple2(
			A2(
				$elm$core$Maybe$withDefault,
				fallback,
				A2(
					$author$project$Practice$getAt,
					A2(
						$elm$core$Basics$min,
						n - 1,
						$elm$core$Basics$floor(
							A2($elm$core$Basics$pow, r, 1.8) * n)),
					list)),
			s);
	});
var $elm$core$Array$length = function (_v0) {
	var len = _v0.a;
	return len;
};
var $author$project$Practice$majorPalette = {
	aE: $elm$core$Array$fromList(
		_List_fromArray(
			[
				{
				n: 0,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[2, 5]),
						_List_fromArray(
						[7, 7, 8])
					])
			},
				{
				n: 5,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[2]),
						_List_fromArray(
						[7, 4])
					])
			},
				{
				n: 7,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[2]),
						_List_fromArray(
						[7, 9, 8])
					])
			},
				{
				n: 9,
				o: _List_fromArray(
					[
						_List_fromArray(
						[1]),
						_List_fromArray(
						[3]),
						_List_fromArray(
						[3, 6])
					])
			},
				{
				n: 2,
				o: _List_fromArray(
					[
						_List_fromArray(
						[1]),
						_List_fromArray(
						[3]),
						_List_fromArray(
						[3])
					])
			},
				{
				n: 10,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[2]),
						_List_fromArray(
						[7])
					])
			},
				{
				n: 4,
				o: _List_fromArray(
					[
						_List_fromArray(
						[1]),
						_List_fromArray(
						[3]),
						_List_fromArray(
						[3])
					])
			},
				{
				n: 6,
				o: _List_fromArray(
					[
						_List_fromArray(
						[11]),
						_List_fromArray(
						[11]),
						_List_fromArray(
						[11])
					])
			},
				{
				n: 8,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[2]),
						_List_fromArray(
						[4])
					])
			},
				{
				n: 3,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[2]),
						_List_fromArray(
						[4])
					])
			},
				{
				n: 2,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[2]),
						_List_fromArray(
						[7])
					])
			},
				{
				n: 5,
				o: _List_fromArray(
					[
						_List_fromArray(
						[1]),
						_List_fromArray(
						[3]),
						_List_fromArray(
						[6])
					])
			}
			])),
	bm: $elm$core$Dict$fromList(
		_List_fromArray(
			[
				_Utils_Tuple2(
				0,
				_List_fromArray(
					[1, 2, 3, 4, 5, 7, 9])),
				_Utils_Tuple2(
				1,
				_List_fromArray(
					[0, 2, 7, 11, 5])),
				_Utils_Tuple2(
				2,
				_List_fromArray(
					[0, 3, 1, 8])),
				_Utils_Tuple2(
				3,
				_List_fromArray(
					[4, 1, 2, 6])),
				_Utils_Tuple2(
				4,
				_List_fromArray(
					[2, 0, 6, 1])),
				_Utils_Tuple2(
				5,
				_List_fromArray(
					[1, 0, 8])),
				_Utils_Tuple2(
				6,
				_List_fromArray(
					[3, 4, 1])),
				_Utils_Tuple2(
				7,
				_List_fromArray(
					[0, 2])),
				_Utils_Tuple2(
				8,
				_List_fromArray(
					[2, 5, 0])),
				_Utils_Tuple2(
				9,
				_List_fromArray(
					[1, 0])),
				_Utils_Tuple2(
				10,
				_List_fromArray(
					[2, 4])),
				_Utils_Tuple2(
				11,
				_List_fromArray(
					[0, 2]))
			]))
};
var $author$project$Practice$maxVariety = function (n) {
	return A2(
		$elm$core$Basics$min,
		n,
		$elm$core$Array$length($author$project$Practice$majorPalette.aE));
};
var $elm$core$Set$member = F2(
	function (key, _v0) {
		var dict = _v0;
		return A2($elm$core$Dict$member, key, dict);
	});
var $author$project$Practice$minorPalette = {
	aE: $elm$core$Array$fromList(
		_List_fromArray(
			[
				{
				n: 0,
				o: _List_fromArray(
					[
						_List_fromArray(
						[1]),
						_List_fromArray(
						[3]),
						_List_fromArray(
						[3, 6])
					])
			},
				{
				n: 5,
				o: _List_fromArray(
					[
						_List_fromArray(
						[1]),
						_List_fromArray(
						[3]),
						_List_fromArray(
						[3])
					])
			},
				{
				n: 7,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[2]),
						_List_fromArray(
						[9, 10])
					])
			},
				{
				n: 8,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[2]),
						_List_fromArray(
						[4])
					])
			},
				{
				n: 10,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[2]),
						_List_fromArray(
						[7])
					])
			},
				{
				n: 3,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[5]),
						_List_fromArray(
						[4])
					])
			},
				{
				n: 7,
				o: _List_fromArray(
					[
						_List_fromArray(
						[1]),
						_List_fromArray(
						[3]),
						_List_fromArray(
						[3])
					])
			},
				{
				n: 2,
				o: _List_fromArray(
					[
						_List_fromArray(
						[11]),
						_List_fromArray(
						[11]),
						_List_fromArray(
						[11])
					])
			},
				{
				n: 5,
				o: _List_fromArray(
					[
						_List_fromArray(
						[0]),
						_List_fromArray(
						[2]),
						_List_fromArray(
						[7])
					])
			}
			])),
	bm: $elm$core$Dict$fromList(
		_List_fromArray(
			[
				_Utils_Tuple2(
				0,
				_List_fromArray(
					[1, 2, 4, 3, 5, 8])),
				_Utils_Tuple2(
				1,
				_List_fromArray(
					[0, 2, 3, 4])),
				_Utils_Tuple2(
				2,
				_List_fromArray(
					[0, 1, 3])),
				_Utils_Tuple2(
				3,
				_List_fromArray(
					[2, 4, 0])),
				_Utils_Tuple2(
				4,
				_List_fromArray(
					[0, 3, 5, 1])),
				_Utils_Tuple2(
				5,
				_List_fromArray(
					[3, 4, 1])),
				_Utils_Tuple2(
				6,
				_List_fromArray(
					[3, 1, 0])),
				_Utils_Tuple2(
				7,
				_List_fromArray(
					[2, 0])),
				_Utils_Tuple2(
				8,
				_List_fromArray(
					[0, 2, 4]))
			]))
};
var $author$project$Practice$pickFrom = F3(
	function (list, fallback, seed) {
		var _v0 = $author$project$Practice$roll(seed);
		var r = _v0.a;
		var s = _v0.b;
		return _Utils_Tuple2(
			A2(
				$elm$core$Maybe$withDefault,
				fallback,
				A2(
					$author$project$Practice$getAt,
					$elm$core$Basics$floor(
						r * $elm$core$List$length(list)),
					list)),
			s);
	});
var $elm$core$Elm$JsArray$push = _JsArray_push;
var $elm$core$Elm$JsArray$singleton = _JsArray_singleton;
var $elm$core$Elm$JsArray$unsafeSet = _JsArray_unsafeSet;
var $elm$core$Array$insertTailInTree = F4(
	function (shift, index, tail, tree) {
		var pos = $elm$core$Array$bitMask & (index >>> shift);
		if (_Utils_cmp(
			pos,
			$elm$core$Elm$JsArray$length(tree)) > -1) {
			if (shift === 5) {
				return A2(
					$elm$core$Elm$JsArray$push,
					$elm$core$Array$Leaf(tail),
					tree);
			} else {
				var newSub = $elm$core$Array$SubTree(
					A4($elm$core$Array$insertTailInTree, shift - $elm$core$Array$shiftStep, index, tail, $elm$core$Elm$JsArray$empty));
				return A2($elm$core$Elm$JsArray$push, newSub, tree);
			}
		} else {
			var value = A2($elm$core$Elm$JsArray$unsafeGet, pos, tree);
			if (!value.$) {
				var subTree = value.a;
				var newSub = $elm$core$Array$SubTree(
					A4($elm$core$Array$insertTailInTree, shift - $elm$core$Array$shiftStep, index, tail, subTree));
				return A3($elm$core$Elm$JsArray$unsafeSet, pos, newSub, tree);
			} else {
				var newSub = $elm$core$Array$SubTree(
					A4(
						$elm$core$Array$insertTailInTree,
						shift - $elm$core$Array$shiftStep,
						index,
						tail,
						$elm$core$Elm$JsArray$singleton(value)));
				return A3($elm$core$Elm$JsArray$unsafeSet, pos, newSub, tree);
			}
		}
	});
var $elm$core$Array$unsafeReplaceTail = F2(
	function (newTail, _v0) {
		var len = _v0.a;
		var startShift = _v0.b;
		var tree = _v0.c;
		var tail = _v0.d;
		var originalTailLen = $elm$core$Elm$JsArray$length(tail);
		var newTailLen = $elm$core$Elm$JsArray$length(newTail);
		var newArrayLen = len + (newTailLen - originalTailLen);
		if (_Utils_eq(newTailLen, $elm$core$Array$branchFactor)) {
			var overflow = _Utils_cmp(newArrayLen >>> $elm$core$Array$shiftStep, 1 << startShift) > 0;
			if (overflow) {
				var newShift = startShift + $elm$core$Array$shiftStep;
				var newTree = A4(
					$elm$core$Array$insertTailInTree,
					newShift,
					len,
					newTail,
					$elm$core$Elm$JsArray$singleton(
						$elm$core$Array$SubTree(tree)));
				return A4($elm$core$Array$Array_elm_builtin, newArrayLen, newShift, newTree, $elm$core$Elm$JsArray$empty);
			} else {
				return A4(
					$elm$core$Array$Array_elm_builtin,
					newArrayLen,
					startShift,
					A4($elm$core$Array$insertTailInTree, startShift, len, newTail, tree),
					$elm$core$Elm$JsArray$empty);
			}
		} else {
			return A4($elm$core$Array$Array_elm_builtin, newArrayLen, startShift, tree, newTail);
		}
	});
var $elm$core$Array$push = F2(
	function (a, array) {
		var tail = array.d;
		return A2(
			$elm$core$Array$unsafeReplaceTail,
			A2($elm$core$Elm$JsArray$push, a, tail),
			array);
	});
var $author$project$Practice$richness = function (s) {
	switch (s) {
		case 1:
			return _Utils_Tuple2(0.45, 0.4);
		case 0:
			return _Utils_Tuple2(0.15, 0.5);
		default:
			return _Utils_Tuple2(0.8, 0.2);
	}
};
var $elm$core$Array$setHelp = F4(
	function (shift, index, value, tree) {
		var pos = $elm$core$Array$bitMask & (index >>> shift);
		var _v0 = A2($elm$core$Elm$JsArray$unsafeGet, pos, tree);
		if (!_v0.$) {
			var subTree = _v0.a;
			var newSub = A4($elm$core$Array$setHelp, shift - $elm$core$Array$shiftStep, index, value, subTree);
			return A3(
				$elm$core$Elm$JsArray$unsafeSet,
				pos,
				$elm$core$Array$SubTree(newSub),
				tree);
		} else {
			var values = _v0.a;
			var newLeaf = A3($elm$core$Elm$JsArray$unsafeSet, $elm$core$Array$bitMask & index, value, values);
			return A3(
				$elm$core$Elm$JsArray$unsafeSet,
				pos,
				$elm$core$Array$Leaf(newLeaf),
				tree);
		}
	});
var $elm$core$Array$set = F3(
	function (index, value, array) {
		var len = array.a;
		var startShift = array.b;
		var tree = array.c;
		var tail = array.d;
		return ((index < 0) || (_Utils_cmp(index, len) > -1)) ? array : ((_Utils_cmp(
			index,
			$elm$core$Array$tailIndex(len)) > -1) ? A4(
			$elm$core$Array$Array_elm_builtin,
			len,
			startShift,
			tree,
			A3($elm$core$Elm$JsArray$unsafeSet, $elm$core$Array$bitMask & index, value, tail)) : A4(
			$elm$core$Array$Array_elm_builtin,
			len,
			startShift,
			A4($elm$core$Array$setHelp, startShift, index, value, tree),
			tail));
	});
var $elm$core$Dict$singleton = F2(
	function (key, value) {
		return A5($elm$core$Dict$RBNode_elm_builtin, 1, key, value, $elm$core$Dict$RBEmpty_elm_builtin, $elm$core$Dict$RBEmpty_elm_builtin);
	});
var $elm$core$Set$singleton = function (key) {
	return A2($elm$core$Dict$singleton, key, 0);
};
var $author$project$Practice$writeChart = F5(
	function (n, k0, key, style, seed0) {
		var k = A3(
			$elm$core$Basics$clamp,
			1,
			$author$project$Practice$maxVariety(n),
			k0);
		var ratio = n / k;
		var holdChance = (ratio >= 3) ? 0.35 : ((ratio >= 2) ? 0.15 : 0);
		var _v0 = $author$project$Practice$richness(style);
		var plain = _v0.a;
		var sevenths = _v0.b;
		var _v1 = $author$project$Practice$roll(seed0);
		var rMinor = _v1.a;
		var s1 = _v1.b;
		var pal = ((rMinor < 0.25) && (_Utils_cmp(
			k,
			$elm$core$Array$length($author$project$Practice$minorPalette.aE)) < 1)) ? $author$project$Practice$minorPalette : $author$project$Practice$majorPalette;
		var chordAt = function (i) {
			return A2(
				$elm$core$Maybe$withDefault,
				{
					n: 0,
					o: _List_fromArray(
						[
							_List_fromArray(
							[0])
						])
				},
				A2($elm$core$Array$get, i, pal.aE));
		};
		var _v2 = A3(
			$elm$core$List$foldl,
			F2(
				function (i, _v3) {
					var acc = _v3.a;
					var s = _v3.b;
					var _v4 = $author$project$Practice$roll(s);
					var r = _v4.a;
					var s_ = _v4.b;
					return _Utils_Tuple2(
						A2(
							$elm$core$List$cons,
							_Utils_Tuple2(i, i + (r * 4.5)),
							acc),
						s_);
				}),
			_Utils_Tuple2(_List_Nil, s1),
			A2(
				$elm$core$List$range,
				1,
				$elm$core$Array$length(pal.aE) - 1));
		var scored = _v2.a;
		var s2 = _v2.b;
		var _v5 = $author$project$Practice$roll(s2);
		var rBase = _v5.a;
		var s3 = _v5.b;
		var base = (_Utils_cmp(rBase, plain) < 0) ? 0 : ((_Utils_cmp(rBase, plain + sevenths) < 0) ? 1 : 2);
		var chosen = A2(
			$elm$core$List$cons,
			0,
			A2(
				$elm$core$List$take,
				k - 1,
				A2(
					$elm$core$List$map,
					$elm$core$Tuple$first,
					A2($elm$core$List$sortBy, $elm$core$Tuple$second, scored))));
		var _v6 = A3(
			$elm$core$List$foldl,
			F2(
				function (i, _v7) {
					var d = _v7.a;
					var s = _v7.b;
					var _v8 = $author$project$Practice$roll(s);
					var ra = _v8.a;
					var sa = _v8.b;
					var _v9 = $author$project$Practice$roll(sa);
					var rb = _v9.a;
					var sb = _v9.b;
					var shift = (ra < 0.25) ? ((rb < 0.5) ? (-1) : 1) : 0;
					var options = A2(
						$elm$core$Maybe$withDefault,
						_List_fromArray(
							[0]),
						A2(
							$author$project$Practice$getAt,
							A3($elm$core$Basics$clamp, 0, 2, base + shift),
							chordAt(i).o));
					var _v10 = A3($author$project$Practice$pickFrom, options, 0, sb);
					var q = _v10.a;
					var sc = _v10.b;
					return _Utils_Tuple2(
						A3($elm$core$Dict$insert, i, q, d),
						sc);
				}),
			_Utils_Tuple2($elm$core$Dict$empty, s3),
			chosen);
		var quality = _v6.a;
		var s4 = _v6.b;
		var inSet = function (c) {
			return A2($elm$core$List$member, c, chosen);
		};
		var lastFixed = ((n >= 2) && (k >= 2)) ? $elm$core$Maybe$Just(
			inSet(2) ? 2 : A2(
				$elm$core$Maybe$withDefault,
				0,
				A2($author$project$Practice$getAt, 1, chosen))) : $elm$core$Maybe$Nothing;
		var fixed = _Utils_eq(lastFixed, $elm$core$Maybe$Nothing) ? 0 : 1;
		var fill = F2(
			function (i, _v11) {
				fill:
				while (true) {
					var seq = _v11.a;
					var used = _v11.b;
					var s = _v11.c;
					if (_Utils_cmp(i, n - fixed) > -1) {
						return _Utils_Tuple3(seq, used, s);
					} else {
						var unused = A2(
							$elm$core$List$filter,
							function (c) {
								return !A2($elm$core$Set$member, c, used);
							},
							chosen);
						var turnaround = function (c) {
							return (!_Utils_eq(lastFixed, $elm$core$Maybe$Nothing)) && (_Utils_eq(i, n - 2) && _Utils_eq(
								$elm$core$Maybe$Just(c),
								lastFixed));
						};
						var prev = A2(
							$elm$core$Maybe$withDefault,
							0,
							A2($elm$core$Array$get, i - 1, seq));
						var run = (i >= 2) && _Utils_eq(
							A2($elm$core$Array$get, i - 2, seq),
							$elm$core$Maybe$Just(prev));
						var left = (n - i) - fixed;
						var _v12 = function () {
							if ((!$elm$core$List$isEmpty(unused)) && (_Utils_cmp(
								$elm$core$List$length(unused),
								left) > -1)) {
								return A3($author$project$Practice$pickFrom, unused, prev, s);
							} else {
								var _v13 = $author$project$Practice$roll(s);
								var ra = _v13.a;
								var sa = _v13.b;
								var _v14 = $author$project$Practice$roll(sa);
								var rb = _v14.a;
								var sb = _v14.b;
								var _v15 = $author$project$Practice$roll(sb);
								var rc = _v15.a;
								var sc = _v15.b;
								if ((!A2($elm$core$Basics$modBy, 4, i)) && ((n >= 8) && ((!(!prev)) && (ra < 0.6)))) {
									return _Utils_Tuple2(0, sa);
								} else {
									if ((!run) && ((!turnaround(prev)) && (_Utils_cmp(rb, holdChance) < 0))) {
										return _Utils_Tuple2(prev, sb);
									} else {
										var wants = A2(
											$elm$core$List$filter,
											function (c) {
												return inSet(c) && ((!_Utils_eq(c, prev)) && (!turnaround(c)));
											},
											A2(
												$elm$core$Maybe$withDefault,
												_List_Nil,
												A2($elm$core$Dict$get, prev, pal.bm)));
										var fresh = A2(
											$elm$core$List$filter,
											function (c) {
												return !A2($elm$core$Set$member, c, used);
											},
											wants);
										var fallback = A2(
											$elm$core$List$filter,
											function (c) {
												return (!_Utils_eq(c, prev)) && (!turnaround(c));
											},
											chosen);
										var _v16 = _Utils_Tuple3(fresh, wants, fallback);
										if (_v16.a.b) {
											var _v17 = _v16.a;
											var f = _v17.a;
											return (rc < 0.6) ? _Utils_Tuple2(f, sc) : A3($author$project$Practice$leanFrom, wants, prev, sc);
										} else {
											if (_v16.b.b) {
												var _v18 = _v16.b;
												return A3($author$project$Practice$leanFrom, wants, prev, sc);
											} else {
												if (_v16.c.b) {
													var _v19 = _v16.c;
													return A3($author$project$Practice$pickFrom, fallback, prev, sc);
												} else {
													return _Utils_Tuple2(prev, sc);
												}
											}
										}
									}
								}
							}
						}();
						var next = _v12.a;
						var s_ = _v12.b;
						var $temp$i = i + 1,
							$temp$_v11 = _Utils_Tuple3(
							A2($elm$core$Array$push, next, seq),
							A2($elm$core$Set$insert, next, used),
							s_);
						i = $temp$i;
						_v11 = $temp$_v11;
						continue fill;
					}
				}
			});
		var _v20 = A2(
			fill,
			1,
			_Utils_Tuple3(
				$elm$core$Array$fromList(
					_List_fromArray(
						[0])),
				A2(
					$author$project$Practice$insertMaybe,
					lastFixed,
					$elm$core$Set$singleton(0)),
				s4));
		var body = _v20.a;
		var s5 = _v20.c;
		var withLast = function () {
			if (!lastFixed.$) {
				var lf = lastFixed.a;
				return A2($elm$core$Array$push, lf, body);
			} else {
				return body;
			}
		}();
		var _v21 = A3(
			$elm$core$List$foldl,
			F2(
				function (c, _v22) {
					var seq = _v22.a;
					var s = _v22.b;
					var repeats = function (i) {
						return _Utils_eq(
							A2($elm$core$Array$get, i, seq),
							A2($elm$core$Array$get, i - 1, seq)) || _Utils_eq(
							A2($elm$core$Array$get, i, seq),
							A2($elm$core$Array$get, i + 1, seq));
					};
					var len = $elm$core$Array$length(seq);
					var _v23 = A2(
						$elm$core$List$filter,
						repeats,
						A2($elm$core$List$range, 1, len - 2));
					if (_v23.b) {
						var spot = _v23.a;
						return _Utils_Tuple2(
							A3($elm$core$Array$set, spot, c, seq),
							s);
					} else {
						var _v24 = $author$project$Practice$roll(s);
						var r = _v24.a;
						var s_ = _v24.b;
						return _Utils_Tuple2(
							A3(
								$elm$core$Array$set,
								A2(
									$elm$core$Basics$max,
									1,
									$elm$core$Basics$floor(r * (len - 1))),
								c,
								seq),
							s_);
					}
				}),
			_Utils_Tuple2(withLast, s5),
			A2(
				$elm$core$List$filter,
				function (c) {
					return !A2(
						$elm$core$List$member,
						c,
						$elm$core$Array$toList(withLast));
				},
				chosen));
		var _final = _v21.a;
		var s6 = _v21.b;
		return _Utils_Tuple2(
			A2(
				$elm$core$List$map,
				function (i) {
					return {
						h: A2(
							$elm$core$Maybe$withDefault,
							0,
							A2($elm$core$Dict$get, i, quality)),
						d: A2(
							$elm$core$Basics$modBy,
							12,
							key + chordAt(i).n)
					};
				},
				$elm$core$Array$toList(_final)),
			s6);
	});
var $author$project$Practice$generate = F3(
	function (n, k, model) {
		var _v0 = A5($author$project$Practice$writeChart, n, k, model.bk, model.F, model.bC);
		var bars = _v0.a;
		var seed = _v0.b;
		return $author$project$Practice$clampSelected(
			_Utils_update(
				model,
				{
					g: A2($author$project$Practice$simplify, model.D, bars),
					bC: seed,
					N: $author$project$Practice$Generated
				}));
	});
var $elm$core$Tuple$pair = F2(
	function (a, b) {
		return _Utils_Tuple2(a, b);
	});
var $author$project$Practice$indexOf = F2(
	function (x, list) {
		return A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$first,
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (_v0) {
						var y = _v0.b;
						return _Utils_eq(y, x);
					},
					A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, list))));
	});
var $elm$core$List$sum = function (numbers) {
	return A3($elm$core$List$foldl, $elm$core$Basics$add, 0, numbers);
};
var $author$project$Practice$keyFit = F2(
	function (bars, k) {
		return $elm$core$List$sum(
			A2(
				$elm$core$List$indexedMap,
				F2(
					function (i, b) {
						var f = $author$project$Practice$fam(b.h);
						var d = A2($elm$core$Basics$modBy, 12, b.d - k);
						var chord = (((!f) || (f === 2)) && A2(
							$elm$core$List$member,
							d,
							_List_fromArray(
								[0, 5, 7]))) ? 2 : (((f === 1) && A2(
							$elm$core$List$member,
							d,
							_List_fromArray(
								[2, 4, 9]))) ? 2 : (((f === 3) && (d === 11)) ? 2 : (((f === 1) && (!d)) ? 1.5 : 0)));
						return chord + (((!i) && (!d)) ? 1.5 : 0);
					}),
				bars));
	});
var $author$project$Practice$followKey = function (model) {
	var best = A3(
		$elm$core$List$foldl,
		F2(
			function (k, _v0) {
				var bk = _v0.a;
				var bs = _v0.b;
				var sc = A2($author$project$Practice$keyFit, model.g, k);
				return (_Utils_cmp(sc, bs) > 0) ? _Utils_Tuple2(k, sc) : _Utils_Tuple2(bk, bs);
			}),
		_Utils_Tuple2(
			model.bk,
			A2($author$project$Practice$keyFit, model.g, model.bk)),
		A2($elm$core$List$range, 0, 11));
	return _Utils_update(
		model,
		{bk: best.a});
};
var $author$project$Practice$setAt = F2(
	function (i, x) {
		return $elm$core$List$indexedMap(
			F2(
				function (j, y) {
					return _Utils_eq(j, i) ? x : y;
				}));
	});
var $author$project$Practice$setChord = F2(
	function (bar, model) {
		return $author$project$Practice$followKey(
			_Utils_update(
				model,
				{
					g: A3($author$project$Practice$setAt, model.Q, bar, model.g),
					N: $author$project$Practice$Custom
				}));
	});
var $elm$core$Set$empty = $elm$core$Dict$empty;
var $elm$core$Set$fromList = function (list) {
	return A3($elm$core$List$foldl, $elm$core$Set$insert, $elm$core$Set$empty, list);
};
var $elm$core$Dict$sizeHelp = F2(
	function (n, dict) {
		sizeHelp:
		while (true) {
			if (dict.$ === -2) {
				return n;
			} else {
				var left = dict.d;
				var right = dict.e;
				var $temp$n = A2($elm$core$Dict$sizeHelp, n + 1, right),
					$temp$dict = left;
				n = $temp$n;
				dict = $temp$dict;
				continue sizeHelp;
			}
		}
	});
var $elm$core$Dict$size = function (dict) {
	return A2($elm$core$Dict$sizeHelp, 0, dict);
};
var $elm$core$Set$size = function (_v0) {
	var dict = _v0;
	return $elm$core$Dict$size(dict);
};
var $author$project$Practice$distinctChords = function (bars) {
	return $elm$core$Set$size(
		$elm$core$Set$fromList(
			A2(
				$elm$core$List$map,
				function (b) {
					return _Utils_Tuple2(
						b.d,
						$author$project$Practice$qualInfo(b.h).an);
				},
				bars)));
};
var $author$project$Practice$minBars = 1;
var $elm$core$List$repeatHelp = F3(
	function (result, n, value) {
		repeatHelp:
		while (true) {
			if (n <= 0) {
				return result;
			} else {
				var $temp$result = A2($elm$core$List$cons, value, result),
					$temp$n = n - 1,
					$temp$value = value;
				result = $temp$result;
				n = $temp$n;
				value = $temp$value;
				continue repeatHelp;
			}
		}
	});
var $elm$core$List$repeat = F2(
	function (n, value) {
		return A3($elm$core$List$repeatHelp, _List_Nil, n, value);
	});
var $author$project$Practice$setCount = F2(
	function (n0, model) {
		var n = A3($elm$core$Basics$clamp, $author$project$Practice$minBars, $author$project$Practice$maxBars, n0);
		var last = A2(
			$elm$core$Maybe$withDefault,
			{h: 2, d: model.bk},
			$elm$core$List$head(
				$elm$core$List$reverse(model.g)));
		return _Utils_eq(model.N, $author$project$Practice$Generated) ? A3(
			$author$project$Practice$generate,
			n,
			$author$project$Practice$distinctChords(model.g),
			model) : $author$project$Practice$clampSelected(
			_Utils_update(
				model,
				{
					g: A2(
						$elm$core$List$take,
						n,
						_Utils_ap(
							model.g,
							A2(
								$elm$core$List$repeat,
								n - $elm$core$List$length(model.g),
								last))),
					N: $author$project$Practice$Custom
				}));
	});
var $author$project$Practice$setKey = F2(
	function (k, model) {
		var _v0 = model.N;
		if (!_v0.$) {
			var id = _v0.a;
			return _Utils_update(
				model,
				{
					g: A3($author$project$Practice$barsFromPreset, model.D, id, k),
					bk: k
				});
		} else {
			return _Utils_update(
				model,
				{
					g: A2(
						$author$project$Practice$simplify,
						model.D,
						A2(
							$elm$core$List$map,
							function (b) {
								return _Utils_update(
									b,
									{
										d: A2($elm$core$Basics$modBy, 12, (b.d + k) - model.bk)
									});
							},
							model.g)),
					bk: k
				});
		}
	});
var $author$project$Practice$step = F2(
	function (msg, model) {
		var selectedBar = A2($author$project$Practice$currentBarAt, model.Q, model);
		switch (msg.$) {
			case 0:
				return _Utils_Tuple2(
					model,
					model._ ? A2($author$project$Practice$command, 'stop', _List_Nil) : A2(
						$author$project$Practice$command,
						'play',
						_List_fromArray(
							[
								_Utils_Tuple2(
								'band',
								$author$project$Practice$encodeBand(model))
							])));
			case 1:
				var s = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							A: $author$project$Practice$styleInfo(s).A,
							u: $author$project$Practice$styleInfo(s).u,
							F: s
						}),
					$elm$core$Platform$Cmd$none);
			case 2:
				var v = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							A: A3(
								$elm$core$Basics$clamp,
								40,
								200,
								A2(
									$elm$core$Maybe$withDefault,
									model.A,
									$elm$core$String$toInt(v)))
						}),
					$elm$core$Platform$Cmd$none);
			case 3:
				var v = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							u: A3(
								$elm$core$Basics$clamp,
								0,
								100,
								A2(
									$elm$core$Maybe$withDefault,
									model.u,
									$elm$core$String$toInt(v)))
						}),
					$elm$core$Platform$Cmd$none);
			case 4:
				var v = msg.a;
				var _v1 = $elm$core$String$toInt(v);
				if (!_v1.$) {
					var k = _v1.a;
					return _Utils_Tuple2(
						A2(
							$author$project$Practice$setKey,
							A2($elm$core$Basics$modBy, 12, k),
							model),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 5:
				var id = msg.a;
				var _v2 = $author$project$Practice$presetById(id);
				if (!_v2.$) {
					return _Utils_Tuple2(
						$author$project$Practice$clampSelected(
							_Utils_update(
								model,
								{
									g: A3($author$project$Practice$barsFromPreset, model.D, id, model.bk),
									N: $author$project$Practice$FromPreset(id)
								})),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 6:
				var n = msg.a;
				return _Utils_Tuple2(
					A2($author$project$Practice$setCount, n, model),
					$elm$core$Platform$Cmd$none);
			case 7:
				var k = msg.a;
				return _Utils_Tuple2(
					A3(
						$author$project$Practice$generate,
						$elm$core$List$length(model.g),
						k,
						model),
					$elm$core$Platform$Cmd$none);
			case 8:
				var i = msg.a;
				return _Utils_Tuple2(
					$author$project$Practice$clampSelected(
						_Utils_update(
							model,
							{Q: i})),
					$elm$core$Platform$Cmd$none);
			case 9:
				var d = msg.a;
				return _Utils_Tuple2(
					$author$project$Practice$clampSelected(
						_Utils_update(
							model,
							{Q: model.Q + d})),
					$elm$core$Platform$Cmd$none);
			case 10:
				var r = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Practice$setChord,
						_Utils_update(
							selectedBar,
							{
								d: A2($elm$core$Basics$modBy, 12, r)
							}),
						model),
					$elm$core$Platform$Cmd$none);
			case 11:
				var d = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Practice$setChord,
						_Utils_update(
							selectedBar,
							{
								d: A2($elm$core$Basics$modBy, 12, selectedBar.d + d)
							}),
						model),
					$elm$core$Platform$Cmd$none);
			case 12:
				var q = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Practice$setChord,
						_Utils_update(
							selectedBar,
							{h: q}),
						model),
					$elm$core$Platform$Cmd$none);
			case 13:
				var d = msg.a;
				var offered = A2(
					$elm$core$List$filter,
					function (t) {
						return model.D || $author$project$Practice$qualInfo(t).aO;
					},
					$author$project$Practice$qualities);
				var idx = function () {
					var _v3 = A2($author$project$Practice$indexOf, selectedBar.h, offered);
					if (!_v3.$) {
						var i = _v3.a;
						return i;
					} else {
						return (d > 0) ? (-1) : 0;
					}
				}();
				var q = A2(
					$elm$core$Maybe$withDefault,
					selectedBar.h,
					A2(
						$author$project$Practice$getAt,
						A2(
							$elm$core$Basics$modBy,
							$elm$core$List$length(offered),
							idx + d),
						offered));
				return _Utils_Tuple2(
					A2(
						$author$project$Practice$setChord,
						_Utils_update(
							selectedBar,
							{h: q}),
						model),
					$elm$core$Platform$Cmd$none);
			case 14:
				var q = function () {
					var _v4 = selectedBar.h;
					switch (_v4) {
						case 1:
							return 0;
						case 3:
							return 2;
						case 6:
							return 5;
						case 5:
							return model.D ? 6 : 1;
						default:
							var other = _v4;
							return (A2(
								$elm$core$List$member,
								other,
								_List_fromArray(
									[2, 7, 8, 9, 10, 4])) && model.D) ? 3 : 1;
					}
				}();
				return _Utils_Tuple2(
					A2(
						$author$project$Practice$setChord,
						_Utils_update(
							selectedBar,
							{h: q}),
						model),
					$elm$core$Platform$Cmd$none);
			case 15:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{D: !model.D}),
					$elm$core$Platform$Cmd$none);
			case 16:
				var c = msg.a;
				var v = msg.b;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							ah: A3(
								$author$project$Practice$setLevel,
								c,
								A3(
									$elm$core$Basics$clamp,
									0,
									100,
									A2(
										$elm$core$Maybe$withDefault,
										0,
										$elm$core$String$toInt(v))),
								model.ah)
						}),
					$elm$core$Platform$Cmd$none);
			case 17:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{aP: ''}),
					A2(
						$author$project$Practice$command,
						model.ag ? 'unlisten' : 'listen',
						_List_Nil));
			case 18:
				var value = msg.a;
				return A2($author$project$Practice$fromBand, value, model);
			case 20:
				return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
			default:
				var token = msg.a;
				return _Utils_eq(token, model.aU) ? _Utils_Tuple2(
					_Utils_update(
						model,
						{a6: false}),
					$elm$core$Platform$Cmd$none) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Practice$update = F2(
	function (msg, model) {
		var _v0 = A2(
			$elm$core$Tuple$mapFirst,
			$author$project$Practice$openMoreIfNeeded,
			A2($author$project$Practice$step, msg, model));
		var next = _v0.a;
		var cmd = _v0.b;
		return _Utils_Tuple2(
			next,
			$elm$core$Platform$Cmd$batch(
				_List_fromArray(
					[
						cmd,
						A2($author$project$Practice$tellBand, model, next)
					])));
	});
var $author$project$Main$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var n = msg.a;
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							e: A2(
								$author$project$Main$mapActive,
								function (neck) {
									return _Utils_update(
										neck,
										{
											d: A2($elm$core$Basics$modBy, 12, n)
										});
								},
								model)
						}));
			case 1:
				var sc = msg.a;
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							e: A2(
								$author$project$Main$mapActive,
								function (neck) {
									return _Utils_update(
										neck,
										{a: sc});
								},
								model),
							P: model.P && (!model.S)
						}));
			case 3:
				var i = msg.a;
				var set = msg.b;
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							e: A2(
								$elm$core$List$indexedMap,
								F2(
									function (j, neck) {
										return _Utils_eq(j, i) ? _Utils_update(
											neck,
											{z: set}) : neck;
									}),
								model.e)
						}));
			case 4:
				var i = msg.a;
				var degree = msg.b;
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							e: A2(
								$elm$core$List$indexedMap,
								F2(
									function (j, neck) {
										return _Utils_eq(j, i) ? _Utils_update(
											neck,
											{O: degree}) : neck;
									}),
								model.e),
							P: model.P && (!model.S)
						}));
			case 2:
				var t = msg.a;
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							b: t,
							aq: $author$project$Main$isCustom(t)
						}));
			case 13:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{aq: !model.aq}),
					$elm$core$Platform$Cmd$none);
			case 14:
				var i = msg.a;
				var opening = (!_Utils_eq(i, model.j)) || (!model.P);
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							j: A2($author$project$Main$clampIndex, model.e, i),
							H: opening ? A2(
								$elm$core$Maybe$withDefault,
								model.H,
								A2(
									$elm$core$Maybe$map,
									A2(
										$elm$core$Basics$composeR,
										function ($) {
											return $.a;
										},
										$author$project$Main$tabOf),
									$elm$core$List$head(
										A2($elm$core$List$drop, i, model.e)))) : model.H,
							k: model.k && (!(model.S && opening)),
							P: opening,
							I: model.I && (!(model.S && opening))
						}));
			case 15:
				var tab = msg.a;
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{H: tab}));
			case 16:
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{k: model.k && (!(model.S && (!model.I))), P: model.P && (!(model.S && (!model.I))), I: !model.I}));
			case 28:
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{k: !model.k, P: model.P && (!(model.S && (!model.k))), I: model.I && (!(model.S && (!model.k)))}));
			case 29:
				var practiceMsg = msg.a;
				var _v1 = A2($author$project$Practice$update, practiceMsg, model.aa);
				var practice = _v1.a;
				var cmd = _v1.b;
				var next = _Utils_update(
					model,
					{aa: practice});
				return A3($author$project$Practice$changesUrl, practiceMsg, model.aa, practice) ? A2(
					$elm$core$Tuple$mapSecond,
					function (c) {
						return $elm$core$Platform$Cmd$batch(
							_List_fromArray(
								[
									c,
									A2($elm$core$Platform$Cmd$map, $author$project$Main$PracticeMsg, cmd)
								]));
					},
					$author$project$Main$sync(next)) : _Utils_Tuple2(
					next,
					A2($elm$core$Platform$Cmd$map, $author$project$Main$PracticeMsg, cmd));
			case 17:
				var width = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							S: _Utils_cmp(width, $author$project$Main$compactWidth) < 0
						}),
					$elm$core$Platform$Cmd$none);
			case 5:
				var s = msg.a;
				var delta = msg.b;
				var newStrings = A2(
					$elm$core$List$indexedMap,
					F2(
						function (i, n) {
							return _Utils_eq(i, s - 1) ? A2($elm$core$Basics$modBy, 12, n + delta) : n;
						}),
					model.b.i);
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							b: $author$project$Main$customFrom(newStrings)
						}));
			case 6:
				var delta = msg.a;
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							b: $author$project$Main$customFrom(
								A2(
									$elm$core$List$map,
									function (n) {
										return A2($elm$core$Basics$modBy, 12, n + delta);
									},
									model.b.i))
						}));
			case 7:
				var delta = msg.a;
				var tuning = A2(
					$author$project$Main$resizeTuning,
					$author$project$Main$stringCount(model.b) + delta,
					model.b);
				var strings = $author$project$Main$stringCount(tuning);
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							e: A2(
								$elm$core$List$map,
								$author$project$Main$normalizeNeck(strings),
								model.e),
							y: A2(
								$elm$core$Maybe$map,
								$author$project$Main$clampString(strings),
								model.y),
							b: tuning
						}));
			case 8:
				var f = msg.a;
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							v: A2($elm$core$Maybe$map, $author$project$Main$clampFocus, f)
						}));
			case 9:
				var s = msg.a;
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							y: A2(
								$elm$core$Maybe$map,
								$author$project$Main$clampString(
									$author$project$Main$stringCount(model.b)),
								s)
						}));
			case 10:
				var sh = msg.a;
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{s: sh}));
			case 11:
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{J: !model.J}));
			case 12:
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{W: !model.W}));
			case 18:
				var i = A2($author$project$Main$clampIndex, model.e, model.j);
				return $author$project$Main$sync(
					_Utils_update(
						model,
						{
							j: i + 1,
							e: A3(
								$author$project$Main$insertAt,
								i + 1,
								$author$project$Main$activeNeck(model),
								model.e)
						}));
			case 19:
				var i = msg.a;
				if ($elm$core$List$length(model.e) <= 1) {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				} else {
					var remaining = _Utils_ap(
						A2($elm$core$List$take, i, model.e),
						A2($elm$core$List$drop, i + 1, model.e));
					return $author$project$Main$sync(
						_Utils_update(
							model,
							{
								j: A2(
									$author$project$Main$clampIndex,
									remaining,
									(_Utils_cmp(model.j, i) > 0) ? (model.j - 1) : model.j),
								e: remaining
							}));
				}
			case 20:
				var i = msg.a;
				var y = msg.b;
				var rowHeight = msg.c;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							j: A2($author$project$Main$clampIndex, model.e, i),
							X: $elm$core$Maybe$Just(
								{aS: i, bB: rowHeight, bG: y, aB: i})
						}),
					$elm$core$Platform$Cmd$none);
			case 21:
				var y = msg.a;
				var _v2 = model.X;
				if (_v2.$ === 1) {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				} else {
					var drag = _v2.a;
					var perRow = model.W ? 2 : 1;
					var slots = perRow * $elm$core$Basics$round(
						(y - drag.bG) / A2($elm$core$Basics$max, 1, drag.bB));
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								X: $elm$core$Maybe$Just(
									_Utils_update(
										drag,
										{
											aB: A2($author$project$Main$clampIndex, model.e, drag.aS + slots)
										}))
							}),
						$elm$core$Platform$Cmd$none);
				}
			case 22:
				var _v3 = model.X;
				if (_v3.$ === 1) {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				} else {
					var drag = _v3.a;
					return $author$project$Main$sync(
						_Utils_update(
							model,
							{
								j: drag.aB,
								X: $elm$core$Maybe$Nothing,
								e: A3($author$project$Main$moveItem, drag.aS, drag.aB, model.e)
							}));
				}
			case 23:
				var url = msg.a;
				var state = $author$project$Main$parseUrl(url);
				var _v4 = A2($author$project$Practice$applyQuery, state.a9, model.aa);
				var practice = _v4.a;
				var practiceCmd = _v4.b;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							j: state.j,
							J: state.J,
							v: state.v,
							e: state.e,
							H: A2(
								$elm$core$Maybe$withDefault,
								A2(
									$elm$core$Maybe$withDefault,
									model.H,
									A2(
										$elm$core$Maybe$map,
										A2(
											$elm$core$Basics$composeR,
											function ($) {
												return $.a;
											},
											$author$project$Main$tabOf),
										$elm$core$List$head(
											A2($elm$core$List$drop, state.j, state.e)))),
								state.H),
							aa: practice,
							k: state.k,
							s: state.s,
							y: state.y,
							b: state.b,
							W: state.W,
							I: A2(
								$elm$core$Maybe$withDefault,
								A2($author$project$Main$optionsByDefault, model.S, state.k),
								state.bn)
						}),
					A2($elm$core$Platform$Cmd$map, $author$project$Main$PracticeMsg, practiceCmd));
			case 24:
				var request = msg.a;
				if (!request.$) {
					var url = request.a;
					return _Utils_Tuple2(
						model,
						A2(
							$elm$browser$Browser$Navigation$pushUrl,
							model.bk,
							$elm$url$Url$toString(url)));
				} else {
					var href = request.a;
					return _Utils_Tuple2(
						model,
						$elm$browser$Browser$Navigation$load(href));
				}
			case 25:
				var next = !model.aN;
				var cmd = next ? $author$project$Main$requestWakeLock(0) : $author$project$Main$releaseWakeLock(0);
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{aN: next}),
					cmd);
			case 26:
				var on = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{aN: on}),
					$elm$core$Platform$Cmd$none);
			default:
				if (msg.d) {
					var s = msg.b;
					var f = msg.c;
					return _Utils_Tuple2(
						model,
						$author$project$Main$playNote(
							A3($author$project$Main$midiAt, model.b, s, f)));
				} else {
					var slot = msg.a;
					var s = msg.b;
					var f = msg.c;
					var toggle = function (neck) {
						return _Utils_update(
							neck,
							{
								a: A2(
									$author$project$Main$toggleInterval,
									A2(
										$elm$core$Basics$modBy,
										12,
										A3($author$project$Main$noteAt, model.b, s, f) - neck.d),
									neck.a)
							});
					};
					var _v6 = $author$project$Main$sync(
						_Utils_update(
							model,
							{
								e: A2(
									$elm$core$List$indexedMap,
									F2(
										function (j, neck) {
											return _Utils_eq(j, slot) ? toggle(neck) : neck;
										}),
									model.e)
							}));
					var synced = _v6.a;
					var cmd = _v6.b;
					return _Utils_Tuple2(
						synced,
						$elm$core$Platform$Cmd$batch(
							_List_fromArray(
								[
									cmd,
									$author$project$Main$playNote(
									A3($author$project$Main$midiAt, model.b, s, f))
								])));
				}
		}
	});
var $author$project$Main$degreeChord = F3(
	function (scale, root, degree) {
		var intervals = $author$project$Main$dedupeInts(
			$author$project$Main$scaleIntervals(scale));
		var at = function (i) {
			return A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$head(
					A2(
						$elm$core$List$drop,
						A2($elm$core$Basics$modBy, 7, i),
						intervals)));
		};
		var bottom = at(degree);
		var fifth = A2(
			$elm$core$Basics$modBy,
			12,
			at(degree + 4) - bottom);
		var third = A2(
			$elm$core$Basics$modBy,
			12,
			at(degree + 2) - bottom);
		var quality = function () {
			var _v0 = _Utils_Tuple2(third, fifth);
			_v0$4:
			while (true) {
				switch (_v0.a) {
					case 3:
						switch (_v0.b) {
							case 7:
								return $elm$core$Maybe$Just($author$project$Main$ChordMinor);
							case 6:
								return $elm$core$Maybe$Just($author$project$Main$TriadDim);
							default:
								break _v0$4;
						}
					case 4:
						switch (_v0.b) {
							case 7:
								return $elm$core$Maybe$Just($author$project$Main$ChordMajor);
							case 8:
								return $elm$core$Maybe$Just($author$project$Main$TriadAug);
							default:
								break _v0$4;
						}
					default:
						break _v0$4;
				}
			}
			return $elm$core$Maybe$Nothing;
		}();
		return ($author$project$Main$hasDegreeChords(scale) && ((degree >= 0) && (degree < 7))) ? A2(
			$elm$core$Maybe$map,
			function (q) {
				return {
					O: degree,
					am: fifth,
					a8: q,
					d: A2($elm$core$Basics$modBy, 12, root + bottom),
					ap: third
				};
			},
			quality) : $elm$core$Maybe$Nothing;
	});
var $author$project$Practice$soundingChord = F2(
	function (open, model) {
		if (open) {
			var bar = $author$project$Practice$currentBar(model);
			var info = $author$project$Practice$qualInfo(bar.h);
			return $elm$core$Maybe$Just(
				{
					am: (info.au === 3) ? 6 : 7,
					d: bar.d,
					ap: ((info.au === 1) || (info.au === 3)) ? 3 : 4,
					cs: $elm$core$Dict$keys(
						$author$project$Practice$chordTones(bar))
				});
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Main$boardAt = F3(
	function (model, i, neck) {
		var picked = A2(
			$elm$core$Maybe$andThen,
			A2($author$project$Main$degreeChord, neck.a, neck.d),
			neck.O);
		return {
			bh: function () {
				if (!picked.$) {
					var dc = picked.a;
					return $elm$core$Maybe$Just(
						{
							am: dc.am,
							d: dc.d,
							ap: dc.ap,
							cs: A2(
								$elm$core$List$map,
								function (t) {
									return A2($elm$core$Basics$modBy, 12, dc.d + t);
								},
								_List_fromArray(
									[0, dc.ap, dc.am]))
						});
				} else {
					return A2($author$project$Practice$soundingChord, model.k, model.aa);
				}
			}(),
			af: picked,
			J: model.J,
			v: model.v,
			an: 'n' + ($elm$core$String$fromInt(i) + '-'),
			d: neck.d,
			a: neck.a,
			s: model.s,
			bE: i,
			y: model.y,
			z: A2(
				$author$project$Main$normalizeSet,
				$author$project$Main$stringCount(model.b),
				neck.z),
			b: model.b
		};
	});
var $author$project$Main$activeBoard = function (model) {
	return A3(
		$author$project$Main$boardAt,
		model,
		A2($author$project$Main$clampIndex, model.e, model.j),
		$author$project$Main$activeNeck(model));
};
var $author$project$Main$AddNeck = {$: 18};
var $elm$html$Html$button = _VirtualDom_node('button');
var $elm$virtual_dom$VirtualDom$style = _VirtualDom_style;
var $elm$html$Html$Attributes$style = $elm$virtual_dom$VirtualDom$style;
var $author$project$Main$buttonBaseStyle = function (active) {
	return _List_fromArray(
		[
			A2($elm$html$Html$Attributes$style, 'padding', '6px 12px'),
			A2($elm$html$Html$Attributes$style, 'margin', '0 4px 0 0'),
			A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--btn-bd)'),
			A2($elm$html$Html$Attributes$style, 'border-radius', '6px'),
			A2($elm$html$Html$Attributes$style, 'cursor', 'pointer'),
			A2($elm$html$Html$Attributes$style, 'font-size', '14px'),
			A2($elm$html$Html$Attributes$style, 'font-family', 'inherit'),
			A2(
			$elm$html$Html$Attributes$style,
			'background',
			active ? 'var(--btn-on-bg)' : 'var(--btn-bg)'),
			A2(
			$elm$html$Html$Attributes$style,
			'color',
			active ? 'var(--btn-on-text)' : 'var(--btn-text)'),
			A2(
			$elm$html$Html$Attributes$style,
			'font-weight',
			active ? '600' : '500')
		]);
};
var $elm$html$Html$Attributes$stringProperty = F2(
	function (key, string) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$string(string));
	});
var $elm$html$Html$Attributes$class = $elm$html$Html$Attributes$stringProperty('className');
var $elm$html$Html$div = _VirtualDom_node('div');
var $elm$virtual_dom$VirtualDom$Normal = function (a) {
	return {$: 0, a: a};
};
var $elm$virtual_dom$VirtualDom$on = _VirtualDom_on;
var $elm$html$Html$Events$on = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$Normal(decoder));
	});
var $elm$html$Html$Events$onClick = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'click',
		$elm$json$Json$Decode$succeed(msg));
};
var $elm$virtual_dom$VirtualDom$text = _VirtualDom_text;
var $elm$html$Html$text = $elm$virtual_dom$VirtualDom$text;
var $author$project$Main$addNeckButton = A2(
	$elm$html$Html$div,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class('no-print'),
			A2($elm$html$Html$Attributes$style, 'margin', '4px 0 0 3px')
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$button,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Events$onClick($author$project$Main$AddNeck)
					]),
				$author$project$Main$buttonBaseStyle(false)),
			_List_fromArray(
				[
					$elm$html$Html$text('+ Add neck')
				]))
		]));
var $elm$core$String$fromFloat = _String_fromNumber;
var $author$project$Main$ToggleViewPanel = {$: 16};
var $elm$virtual_dom$VirtualDom$attribute = F2(
	function (key, value) {
		return A2(
			_VirtualDom_attribute,
			_VirtualDom_noOnOrFormAction(key),
			_VirtualDom_noJavaScriptOrHtmlUri(value));
	});
var $elm$html$Html$Attributes$attribute = $elm$virtual_dom$VirtualDom$attribute;
var $elm$svg$Svg$trustedNode = _VirtualDom_nodeNS('http://www.w3.org/2000/svg');
var $elm$svg$Svg$circle = $elm$svg$Svg$trustedNode('circle');
var $elm$svg$Svg$Attributes$cx = _VirtualDom_attribute('cx');
var $elm$svg$Svg$Attributes$cy = _VirtualDom_attribute('cy');
var $elm$svg$Svg$Attributes$d = _VirtualDom_attribute('d');
var $elm$svg$Svg$Attributes$fill = _VirtualDom_attribute('fill');
var $elm$svg$Svg$Attributes$height = _VirtualDom_attribute('height');
var $elm$svg$Svg$path = $elm$svg$Svg$trustedNode('path');
var $elm$svg$Svg$Attributes$r = _VirtualDom_attribute('r');
var $elm$svg$Svg$Attributes$stroke = _VirtualDom_attribute('stroke');
var $elm$svg$Svg$Attributes$strokeLinecap = _VirtualDom_attribute('stroke-linecap');
var $elm$svg$Svg$Attributes$strokeLinejoin = _VirtualDom_attribute('stroke-linejoin');
var $elm$svg$Svg$Attributes$strokeWidth = _VirtualDom_attribute('stroke-width');
var $elm$svg$Svg$svg = $elm$svg$Svg$trustedNode('svg');
var $elm$html$Html$Attributes$title = $elm$html$Html$Attributes$stringProperty('title');
var $elm$svg$Svg$Attributes$viewBox = _VirtualDom_attribute('viewBox');
var $elm$svg$Svg$Attributes$width = _VirtualDom_attribute('width');
var $author$project$Main$gearButton = function (model) {
	return A2(
		$elm$html$Html$button,
		_Utils_ap(
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick($author$project$Main$ToggleViewPanel),
					A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Display options'),
					A2(
					$elm$html$Html$Attributes$attribute,
					'aria-expanded',
					model.I ? 'true' : 'false'),
					$elm$html$Html$Attributes$title('Display options'),
					$elm$html$Html$Attributes$class('no-print')
				]),
			_Utils_ap(
				$author$project$Main$buttonBaseStyle(model.I),
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'padding', '5px 7px'),
						A2($elm$html$Html$Attributes$style, 'line-height', '0')
					]))),
		_List_fromArray(
			[
				A2(
				$elm$svg$Svg$svg,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$viewBox('0 0 24 24'),
						$elm$svg$Svg$Attributes$width('18'),
						$elm$svg$Svg$Attributes$height('18'),
						$elm$svg$Svg$Attributes$fill('none'),
						$elm$svg$Svg$Attributes$stroke('currentColor'),
						$elm$svg$Svg$Attributes$strokeWidth('2'),
						$elm$svg$Svg$Attributes$strokeLinecap('round'),
						$elm$svg$Svg$Attributes$strokeLinejoin('round')
					]),
				_List_fromArray(
					[
						A2(
						$elm$svg$Svg$circle,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$cx('12'),
								$elm$svg$Svg$Attributes$cy('12'),
								$elm$svg$Svg$Attributes$r('3')
							]),
						_List_Nil),
						A2(
						$elm$svg$Svg$path,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$d('M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z')
							]),
						_List_Nil)
					]))
			]));
};
var $elm$html$Html$h1 = _VirtualDom_node('h1');
var $elm$virtual_dom$VirtualDom$map = _VirtualDom_map;
var $elm$html$Html$map = $elm$virtual_dom$VirtualDom$map;
var $author$project$Main$orderedNecks = function (model) {
	var _v0 = model.X;
	if (!_v0.$) {
		var drag = _v0.a;
		return A3($author$project$Main$moveItem, drag.aS, drag.aB, model.e);
	} else {
		return model.e;
	}
};
var $author$project$Main$TogglePractice = {$: 28};
var $author$project$Practice$isPlaying = function ($) {
	return $._;
};
var $elm$html$Html$span = _VirtualDom_node('span');
var $author$project$Main$practiceButton = function (model) {
	return A2(
		$elm$html$Html$button,
		_Utils_ap(
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick($author$project$Main$TogglePractice),
					A2(
					$elm$html$Html$Attributes$attribute,
					'aria-expanded',
					model.k ? 'true' : 'false'),
					$elm$html$Html$Attributes$title('Practice soloing over a backing band'),
					$elm$html$Html$Attributes$class('no-print')
				]),
			$author$project$Main$buttonBaseStyle(model.k)),
		_List_fromArray(
			[
				$author$project$Practice$isPlaying(model.aa) ? A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'display', 'inline-block'),
						A2($elm$html$Html$Attributes$style, 'width', '8px'),
						A2($elm$html$Html$Attributes$style, 'height', '8px'),
						A2($elm$html$Html$Attributes$style, 'border-radius', '50%'),
						A2($elm$html$Html$Attributes$style, 'background', 'currentColor'),
						A2($elm$html$Html$Attributes$style, 'margin-right', '6px'),
						A2($elm$html$Html$Attributes$style, 'vertical-align', '1px')
					]),
				_List_Nil) : $elm$html$Html$text(''),
				$elm$html$Html$text('Practice')
			]));
};
var $author$project$Main$fretWidth = 58;
var $author$project$Main$leftMargin = 18;
var $author$project$Main$nutWidth = 70;
var $author$project$Main$rightMargin = 18;
var $author$project$Main$totalWidth = (($author$project$Main$leftMargin + $author$project$Main$nutWidth) + ($author$project$Main$fretWidth * $author$project$Main$numFrets)) + $author$project$Main$rightMargin;
var $author$project$Practice$Select = function (a) {
	return {$: 8, a: a};
};
var $author$project$Practice$boolString = function (b) {
	return b ? 'true' : 'false';
};
var $author$project$Practice$noteNames = $elm$core$Array$fromList(
	_List_fromArray(
		['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B']));
var $author$project$Practice$noteName = function (pc) {
	return A2(
		$elm$core$Maybe$withDefault,
		'?',
		A2(
			$elm$core$Array$get,
			A2($elm$core$Basics$modBy, 12, pc),
			$author$project$Practice$noteNames));
};
var $author$project$Practice$degreeNumerals = $elm$core$Array$fromList(
	_List_fromArray(
		['I', '♭II', 'II', '♭III', 'III', 'IV', '♯IV', 'V', '♭VI', 'VI', '♭VII', 'VII']));
var $elm$core$String$toLower = _String_toLower;
var $author$project$Practice$numeral = F2(
	function (key, bar) {
		var rn = A2(
			$elm$core$Maybe$withDefault,
			'?',
			A2(
				$elm$core$Array$get,
				A2($elm$core$Basics$modBy, 12, bar.d - key),
				$author$project$Practice$degreeNumerals));
		var info = $author$project$Practice$qualInfo(bar.h);
		var _v0 = info.au;
		switch (_v0) {
			case 3:
				return $elm$core$String$toLower(rn) + '°7';
			case 1:
				return _Utils_ap(
					$elm$core$String$toLower(rn),
					A2($elm$core$String$dropLeft, 1, info.aT));
			default:
				return _Utils_ap(rn, info.aT);
		}
	});
var $author$project$Practice$barView = F3(
	function (model, i, bar) {
		var selected = _Utils_eq(i, model.Q);
		var info = $author$project$Practice$qualInfo(bar.h);
		var current = model._ && ((!_Utils_eq(model.az, $elm$core$Maybe$Nothing)) && _Utils_eq(
			$author$project$Practice$currentIndex(model),
			i));
		var beat = A2(
			$elm$core$Maybe$withDefault,
			-1,
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.bg;
				},
				model.az));
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick(
					$author$project$Practice$Select(i)),
					A2($elm$html$Html$Attributes$attribute, 'role', 'listitem'),
					A2(
					$elm$html$Html$Attributes$attribute,
					'aria-pressed',
					$author$project$Practice$boolString(selected)),
					A2(
					$elm$html$Html$Attributes$attribute,
					'aria-label',
					'Bar ' + ($elm$core$String$fromInt(i + 1) + (': ' + ($author$project$Practice$noteName(bar.d) + (' ' + (info.r + (', ' + A2($author$project$Practice$numeral, model.bk, bar)))))))),
					A2($elm$html$Html$Attributes$style, 'display', 'grid'),
					A2($elm$html$Html$Attributes$style, 'gap', '4px'),
					A2($elm$html$Html$Attributes$style, 'justify-items', 'start'),
					A2($elm$html$Html$Attributes$style, 'text-align', 'left'),
					A2($elm$html$Html$Attributes$style, 'padding', '6px 9px 7px'),
					A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--btn-bd)'),
					A2($elm$html$Html$Attributes$style, 'border-radius', '6px'),
					A2($elm$html$Html$Attributes$style, 'cursor', 'pointer'),
					A2($elm$html$Html$Attributes$style, 'font-family', 'inherit'),
					A2($elm$html$Html$Attributes$style, 'min-width', '0'),
					A2(
					$elm$html$Html$Attributes$style,
					'background',
					selected ? 'var(--btn-on-bg)' : 'var(--btn-bg)'),
					A2(
					$elm$html$Html$Attributes$style,
					'color',
					selected ? 'var(--btn-on-text)' : 'var(--btn-text)'),
					A2(
					$elm$html$Html$Attributes$style,
					'box-shadow',
					current ? '0 0 0 2px var(--group-bg), 0 0 0 4px var(--btn-on-bg)' : 'none')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '12px'),
							A2($elm$html$Html$Attributes$style, 'opacity', '0.7'),
							A2($elm$html$Html$Attributes$style, 'white-space', 'nowrap')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							A2($author$project$Practice$numeral, model.bk, bar))
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '24px'),
							A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
							A2($elm$html$Html$Attributes$style, 'line-height', '1'),
							A2($elm$html$Html$Attributes$style, 'white-space', 'nowrap')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Practice$noteName(bar.d)),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'font-size', '14px'),
									A2($elm$html$Html$Attributes$style, 'vertical-align', '0.5em'),
									A2($elm$html$Html$Attributes$style, 'font-weight', '500')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(info.aT)
								]))
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'display', 'flex'),
							A2($elm$html$Html$Attributes$style, 'gap', '5px')
						]),
					A2(
						$elm$core$List$map,
						function (k) {
							return A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										A2($elm$html$Html$Attributes$style, 'width', '7px'),
										A2($elm$html$Html$Attributes$style, 'height', '7px'),
										A2($elm$html$Html$Attributes$style, 'border-radius', '50%'),
										A2($elm$html$Html$Attributes$style, 'border', '1.5px solid currentColor'),
										A2(
										$elm$html$Html$Attributes$style,
										'opacity',
										(current && (_Utils_cmp(k, beat) < 1)) ? '1' : '0.45'),
										A2(
										$elm$html$Html$Attributes$style,
										'background',
										(current && (_Utils_cmp(k, beat) < 1)) ? 'currentColor' : 'transparent')
									]),
								_List_Nil);
						},
						A2($elm$core$List$range, 0, 3)))
				]));
	});
var $author$project$Practice$feelName = function (model) {
	return (model.F === 2) ? 'Triplets' : ((model.u < 20) ? 'Straight 8ths' : ((model.u < 60) ? 'Light swing' : 'Shuffle'));
};
var $author$project$Practice$chordName = function (bar) {
	return _Utils_ap(
		$author$project$Practice$noteName(bar.d),
		$author$project$Practice$qualInfo(bar.h).aT);
};
var $author$project$Practice$keyDegrees = $elm$core$Array$fromList(
	_List_fromArray(
		['1', '♭2', '2', '♭3', '3', '4', '♭5', '5', '♭6', '6', '♭7', '7']));
var $author$project$Practice$noteCell = F3(
	function (model, tones, d) {
		var pc = A2($elm$core$Basics$modBy, 12, model.bk + d);
		var role = A2($author$project$Practice$roleOf, model, pc);
		var heard = model.ag && _Utils_eq(
			model.av,
			$elm$core$Maybe$Just(pc));
		var ring = function () {
			if (!heard) {
				return _List_Nil;
			} else {
				switch (role) {
					case 0:
						return _List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'box-shadow', '0 0 0 3px var(--hit)')
							]);
					case 3:
						return _List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'box-shadow', '0 0 0 3px var(--miss)'),
								A2($elm$html$Html$Attributes$style, 'background', 'color-mix(in srgb, var(--miss) 25%, var(--note-bg))')
							]);
					default:
						return _List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'box-shadow', '0 0 0 3px var(--text)')
							]);
				}
			}
		}();
		var chordRoot = (!role) && _Utils_eq(
			pc,
			$author$project$Practice$currentBar(model).d);
		var _v0 = function () {
			switch (role) {
				case 0:
					return chordRoot ? _Utils_Tuple2(
						'chord root',
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'background', 'var(--root-bg)'),
								A2($elm$html$Html$Attributes$style, 'border-color', 'var(--root-bg)'),
								A2($elm$html$Html$Attributes$style, 'color', 'var(--root-text)')
							])) : _Utils_Tuple2(
						'chord tone',
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'border', '2px solid var(--chord-bd)'),
								A2($elm$html$Html$Attributes$style, 'padding', '3px 0 4px')
							]));
				case 1:
					return _Utils_Tuple2('in the key', _List_Nil);
				case 2:
					return _Utils_Tuple2(
						'blue note',
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'border-style', 'dashed')
							]));
				default:
					return _Utils_Tuple2(
						'outside',
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'border-style', 'dotted'),
								A2($elm$html$Html$Attributes$style, 'background', 'transparent'),
								A2(
								$elm$html$Html$Attributes$style,
								'opacity',
								heard ? '1' : '0.4')
							]));
			}
		}();
		var label = _v0.a;
		var roleStyles = _v0.b;
		return A2(
			$elm$html$Html$div,
			_Utils_ap(
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$attribute, 'role', 'listitem'),
						A2(
						$elm$html$Html$Attributes$attribute,
						'aria-label',
						$author$project$Practice$noteName(pc) + (', ' + label)),
						A2($elm$html$Html$Attributes$style, 'text-align', 'center'),
						A2($elm$html$Html$Attributes$style, 'padding', '4px 0 5px'),
						A2($elm$html$Html$Attributes$style, 'border-radius', '4px'),
						A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--note-bd)'),
						A2($elm$html$Html$Attributes$style, 'background', 'var(--note-bg)'),
						A2($elm$html$Html$Attributes$style, 'color', 'var(--note-text)'),
						A2($elm$html$Html$Attributes$style, 'min-width', '0'),
						A2($elm$html$Html$Attributes$style, 'transition', 'background 0.12s, box-shadow 0.08s, opacity 0.12s')
					]),
				_Utils_ap(roleStyles, ring)),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '10px'),
							A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
							A2($elm$html$Html$Attributes$style, 'height', '12px'),
							A2($elm$html$Html$Attributes$style, 'line-height', '12px')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							A2(
								$elm$core$Maybe$withDefault,
								'',
								A2($elm$core$Dict$get, pc, tones)))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '17px'),
							A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
							A2($elm$html$Html$Attributes$style, 'line-height', '1.2')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Practice$noteName(pc))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '10px'),
							A2($elm$html$Html$Attributes$style, 'opacity', '0.65')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							A2(
								$elm$core$Maybe$withDefault,
								'',
								A2($elm$core$Array$get, d, $author$project$Practice$keyDegrees)))
						]))
				]));
	});
var $author$project$Practice$strong = function (s) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'color', 'var(--text)'),
				A2($elm$html$Html$Attributes$style, 'font-weight', '600')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(s)
			]));
};
var $author$project$Practice$notesStrip = function (model) {
	var legendChip = F2(
		function (extra, label) {
			return A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
						A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
						A2($elm$html$Html$Attributes$style, 'gap', '4px')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_Utils_ap(
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'width', '10px'),
									A2($elm$html$Html$Attributes$style, 'height', '10px'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '2px'),
									A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--note-bd)'),
									A2($elm$html$Html$Attributes$style, 'background', 'var(--note-bg)')
								]),
							extra),
						_List_Nil),
						$elm$html$Html$text(label)
					]));
		});
	var bar = $author$project$Practice$currentBar(model);
	var tones = $author$project$Practice$chordTones(bar);
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'margin-top', '10px')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'display', 'flex'),
						A2($elm$html$Html$Attributes$style, 'justify-content', 'space-between'),
						A2($elm$html$Html$Attributes$style, 'align-items', 'baseline'),
						A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
						A2($elm$html$Html$Attributes$style, 'gap', '4px 14px'),
						A2($elm$html$Html$Attributes$style, 'margin-bottom', '6px'),
						A2($elm$html$Html$Attributes$style, 'font-size', '12px'),
						A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text('Notes over '),
								$author$project$Practice$strong(
								$author$project$Practice$chordName(bar))
							])),
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'display', 'flex'),
								A2($elm$html$Html$Attributes$style, 'gap', '12px'),
								A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap')
							]),
						_List_fromArray(
							[
								A2(
								legendChip,
								_List_fromArray(
									[
										A2($elm$html$Html$Attributes$style, 'background', 'var(--root-bg)'),
										A2($elm$html$Html$Attributes$style, 'border-color', 'var(--root-bg)')
									]),
								'Chord root'),
								A2(
								legendChip,
								_List_fromArray(
									[
										A2($elm$html$Html$Attributes$style, 'border', '2px solid var(--chord-bd)')
									]),
								'Chord tone'),
								A2(legendChip, _List_Nil, 'In the key'),
								A2(
								legendChip,
								_List_fromArray(
									[
										A2($elm$html$Html$Attributes$style, 'border-style', 'dashed')
									]),
								'Blue note'),
								A2(
								legendChip,
								_List_fromArray(
									[
										A2($elm$html$Html$Attributes$style, 'border-style', 'dotted'),
										A2($elm$html$Html$Attributes$style, 'opacity', '0.45'),
										A2($elm$html$Html$Attributes$style, 'background', 'transparent')
									]),
								'Outside')
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$attribute, 'role', 'list'),
						A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Notes for the current chord'),
						A2($elm$html$Html$Attributes$style, 'display', 'grid'),
						A2($elm$html$Html$Attributes$style, 'grid-template-columns', 'repeat(12, minmax(0, 1fr))'),
						A2($elm$html$Html$Attributes$style, 'gap', '4px')
					]),
				A2(
					$elm$core$List$map,
					A2($author$project$Practice$noteCell, model, tones),
					A2($elm$core$List$range, 0, 11)))
			]));
};
var $author$project$Practice$chart = function (model) {
	var title = $author$project$Practice$noteName(model.bk) + (' ' + function () {
		var _v0 = model.N;
		if (!_v0.$) {
			var id = _v0.a;
			return A2(
				$elm$core$Maybe$withDefault,
				'blues',
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.r;
					},
					$author$project$Practice$presetById(id)));
		} else {
			return 'blues';
		}
	}());
	var n = $elm$core$List$length(model.g);
	var miss = model.a6 || (model.ag && _Utils_eq(
		A2(
			$elm$core$Maybe$map,
			$author$project$Practice$roleOf(model),
			model.av),
		$elm$core$Maybe$Just(3)));
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Chord chart'),
				A2($elm$html$Html$Attributes$style, 'background', 'var(--group-bg)'),
				A2($elm$html$Html$Attributes$style, 'border-radius', '8px'),
				A2($elm$html$Html$Attributes$style, 'padding', '8px 10px 10px'),
				A2(
				$elm$html$Html$Attributes$style,
				'box-shadow',
				miss ? '0 0 0 3px var(--miss)' : 'none'),
				A2($elm$html$Html$Attributes$style, 'transition', 'box-shadow 0.12s')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'display', 'flex'),
						A2($elm$html$Html$Attributes$style, 'justify-content', 'space-between'),
						A2($elm$html$Html$Attributes$style, 'align-items', 'baseline'),
						A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
						A2($elm$html$Html$Attributes$style, 'gap', '4px 16px'),
						A2($elm$html$Html$Attributes$style, 'margin-bottom', '8px')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'font-size', '18px'),
								A2($elm$html$Html$Attributes$style, 'font-weight', '600')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(title)
							])),
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'display', 'flex'),
								A2($elm$html$Html$Attributes$style, 'gap', '14px'),
								A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
								A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)')
							]),
						A2(
							$elm$core$List$map,
							function (s) {
								return A2(
									$elm$html$Html$span,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text(s)
										]));
							},
							_List_fromArray(
								[
									_Utils_ap(
									(model.F === 2) ? '♩. = ' : '♩ = ',
									$elm$core$String$fromInt(model.A)),
									$author$project$Practice$styleInfo(model.F).ck,
									$author$project$Practice$feelName(model),
									_Utils_ap(
									$elm$core$String$fromInt(n),
									(n === 1) ? ' bar' : ' bars')
								])))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$attribute, 'role', 'list'),
						A2($elm$html$Html$Attributes$style, 'display', 'grid'),
						A2($elm$html$Html$Attributes$style, 'grid-template-columns', 'repeat(4, minmax(0, 1fr))'),
						A2($elm$html$Html$Attributes$style, 'gap', '6px')
					]),
				A2(
					$elm$core$List$indexedMap,
					$author$project$Practice$barView(model),
					model.g)),
				$author$project$Practice$notesStrip(model)
			]));
};
var $author$project$Practice$Generate = function (a) {
	return {$: 7, a: a};
};
var $author$project$Practice$SetBpm = function (a) {
	return {$: 2, a: a};
};
var $author$project$Practice$SetCount = function (a) {
	return {$: 6, a: a};
};
var $author$project$Practice$SetFeel = function (a) {
	return {$: 3, a: a};
};
var $author$project$Practice$SetKey = function (a) {
	return {$: 4, a: a};
};
var $author$project$Practice$SetPreset = function (a) {
	return {$: 5, a: a};
};
var $author$project$Practice$SetStyle = function (a) {
	return {$: 1, a: a};
};
var $author$project$Practice$btn = function (active) {
	return _List_fromArray(
		[
			A2($elm$html$Html$Attributes$style, 'padding', '6px 12px'),
			A2($elm$html$Html$Attributes$style, 'margin', '0 4px 0 0'),
			A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--btn-bd)'),
			A2($elm$html$Html$Attributes$style, 'border-radius', '6px'),
			A2($elm$html$Html$Attributes$style, 'cursor', 'pointer'),
			A2($elm$html$Html$Attributes$style, 'font-size', '14px'),
			A2($elm$html$Html$Attributes$style, 'font-family', 'inherit'),
			A2(
			$elm$html$Html$Attributes$style,
			'background',
			active ? 'var(--btn-on-bg)' : 'var(--btn-bg)'),
			A2(
			$elm$html$Html$Attributes$style,
			'color',
			active ? 'var(--btn-on-text)' : 'var(--btn-text)'),
			A2(
			$elm$html$Html$Attributes$style,
			'font-weight',
			active ? '600' : '500')
		]);
};
var $author$project$Practice$capitalize = function (s) {
	return _Utils_ap(
		$elm$core$String$toUpper(
			A2($elm$core$String$left, 1, s)),
		A2($elm$core$String$dropLeft, 1, s));
};
var $author$project$Practice$caption = function (name) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'font-size', '11px'),
				A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
				A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
				A2($elm$html$Html$Attributes$style, 'text-transform', 'uppercase'),
				A2($elm$html$Html$Attributes$style, 'letter-spacing', '0.06em'),
				A2($elm$html$Html$Attributes$style, 'margin', '0 0 5px 1px')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(name)
			]));
};
var $author$project$Practice$card = F2(
	function (name, children) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'background', 'var(--group-bg)'),
					A2($elm$html$Html$Attributes$style, 'border-radius', '8px'),
					A2($elm$html$Html$Attributes$style, 'padding', '6px 8px 8px'),
					A2($elm$html$Html$Attributes$style, 'min-width', '0')
				]),
			A2(
				$elm$core$List$cons,
				$author$project$Practice$caption(name),
				children));
	});
var $elm$html$Html$Events$alwaysStop = function (x) {
	return _Utils_Tuple2(x, true);
};
var $elm$virtual_dom$VirtualDom$MayStopPropagation = function (a) {
	return {$: 1, a: a};
};
var $elm$html$Html$Events$stopPropagationOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayStopPropagation(decoder));
	});
var $elm$html$Html$Events$targetValue = A2(
	$elm$json$Json$Decode$at,
	_List_fromArray(
		['target', 'value']),
	$elm$json$Json$Decode$string);
var $elm$html$Html$Events$onInput = function (tagger) {
	return A2(
		$elm$html$Html$Events$stopPropagationOn,
		'input',
		A2(
			$elm$json$Json$Decode$map,
			$elm$html$Html$Events$alwaysStop,
			A2($elm$json$Json$Decode$map, tagger, $elm$html$Html$Events$targetValue)));
};
var $elm$html$Html$option = _VirtualDom_node('option');
var $elm$html$Html$select = _VirtualDom_node('select');
var $elm$json$Json$Encode$bool = _Json_wrap;
var $elm$html$Html$Attributes$boolProperty = F2(
	function (key, bool) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$bool(bool));
	});
var $elm$html$Html$Attributes$selected = $elm$html$Html$Attributes$boolProperty('selected');
var $elm$html$Html$Attributes$value = $elm$html$Html$Attributes$stringProperty('value');
var $author$project$Practice$dropdown = F3(
	function (toMsg, current, options) {
		return A2(
			$elm$html$Html$select,
			_List_fromArray(
				[
					$elm$html$Html$Events$onInput(toMsg),
					A2($elm$html$Html$Attributes$style, 'font', 'inherit'),
					A2($elm$html$Html$Attributes$style, 'font-size', '14px'),
					A2($elm$html$Html$Attributes$style, 'padding', '5px 8px'),
					A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--btn-bd)'),
					A2($elm$html$Html$Attributes$style, 'border-radius', '6px'),
					A2($elm$html$Html$Attributes$style, 'background', 'var(--btn-bg)'),
					A2($elm$html$Html$Attributes$style, 'color', 'var(--btn-text)'),
					A2($elm$html$Html$Attributes$style, 'min-width', '120px')
				]),
			A2(
				$elm$core$List$map,
				function (_v0) {
					var v = _v0.a;
					var label = _v0.b;
					return A2(
						$elm$html$Html$option,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$value(v),
								$elm$html$Html$Attributes$selected(
								_Utils_eq(v, current))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(label)
							]));
				},
				options));
	});
var $author$project$Practice$Commit = {$: 20};
var $elm$html$Html$Attributes$disabled = $elm$html$Html$Attributes$boolProperty('disabled');
var $elm$html$Html$input = _VirtualDom_node('input');
var $elm$html$Html$Attributes$max = $elm$html$Html$Attributes$stringProperty('max');
var $elm$html$Html$Attributes$min = $elm$html$Html$Attributes$stringProperty('min');
var $elm$html$Html$Attributes$type_ = $elm$html$Html$Attributes$stringProperty('type');
var $author$project$Practice$slider = F5(
	function (lo, hi, value, toMsg, disabled) {
		return A2(
			$elm$html$Html$input,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$type_('range'),
					$elm$html$Html$Attributes$min(
					$elm$core$String$fromInt(lo)),
					$elm$html$Html$Attributes$max(
					$elm$core$String$fromInt(hi)),
					$elm$html$Html$Attributes$value(
					$elm$core$String$fromInt(value)),
					$elm$html$Html$Attributes$disabled(disabled),
					$elm$html$Html$Events$onInput(toMsg),
					A2(
					$elm$html$Html$Events$on,
					'change',
					$elm$json$Json$Decode$succeed($author$project$Practice$Commit)),
					A2($elm$html$Html$Attributes$style, 'width', '100%'),
					A2($elm$html$Html$Attributes$style, 'min-width', '110px'),
					A2($elm$html$Html$Attributes$style, 'margin', '4px 0'),
					A2($elm$html$Html$Attributes$style, 'accent-color', 'var(--btn-on-bg)'),
					A2(
					$elm$html$Html$Attributes$style,
					'opacity',
					disabled ? '0.35' : '1')
				]),
			_List_Nil);
	});
var $author$project$Practice$stepper = F7(
	function (lessLabel, moreLabel, value, canLess, canMore, less, more) {
		var side = F4(
			function (label, enabled, msg, glyph) {
				return A2(
					$elm$html$Html$button,
					A2(
						$elm$core$List$cons,
						$elm$html$Html$Events$onClick(msg),
						A2(
							$elm$core$List$cons,
							A2($elm$html$Html$Attributes$attribute, 'aria-label', label),
							A2(
								$elm$core$List$cons,
								$elm$html$Html$Attributes$disabled(!enabled),
								_Utils_ap(
									$author$project$Practice$btn(false),
									_List_fromArray(
										[
											A2($elm$html$Html$Attributes$style, 'margin', '0'),
											A2($elm$html$Html$Attributes$style, 'min-width', '34px'),
											A2(
											$elm$html$Html$Attributes$style,
											'opacity',
											enabled ? '1' : '0.4')
										]))))),
					_List_fromArray(
						[
							$elm$html$Html$text(glyph)
						]));
			});
		return A2(
			$elm$html$Html$span,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'gap', '8px')
				]),
			_List_fromArray(
				[
					A4(side, lessLabel, canLess, less, '−'),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'min-width', '2ch'),
							A2($elm$html$Html$Attributes$style, 'text-align', 'center'),
							A2($elm$html$Html$Attributes$style, 'font-size', '16px'),
							A2($elm$html$Html$Attributes$style, 'font-weight', '600')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$elm$core$String$fromInt(value))
						])),
					A4(side, moreLabel, canMore, more, '+')
				]));
	});
var $author$project$Practice$controls = function (model) {
	var variety = $author$project$Practice$distinctChords(model.g);
	var n = $elm$core$List$length(model.g);
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'display', 'flex'),
				A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
				A2($elm$html$Html$Attributes$style, 'gap', '8px')
			]),
		_List_fromArray(
			[
				A2(
				$author$project$Practice$card,
				'Style',
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'display', 'flex'),
								A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
								A2($elm$html$Html$Attributes$style, 'row-gap', '4px')
							]),
						A2(
							$elm$core$List$map,
							function (s) {
								return A2(
									$elm$html$Html$button,
									A2(
										$elm$core$List$cons,
										$elm$html$Html$Events$onClick(
											$author$project$Practice$SetStyle(s)),
										$author$project$Practice$btn(
											_Utils_eq(s, model.F))),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$author$project$Practice$styleInfo(s).r)
										]));
							},
							$author$project$Practice$styles)),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'font-size', '12px'),
								A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
								A2($elm$html$Html$Attributes$style, 'margin-top', '5px')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								$author$project$Practice$styleInfo(model.F).b$)
							]))
					])),
				A2(
				$author$project$Practice$card,
				'Tempo',
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'font-size', '18px'),
								A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
								A2($elm$html$Html$Attributes$style, 'font-variant-numeric', 'tabular-nums')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								$elm$core$String$fromInt(model.A)),
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										A2($elm$html$Html$Attributes$style, 'font-size', '12px'),
										A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
										A2($elm$html$Html$Attributes$style, 'font-weight', '500')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(' bpm')
									]))
							])),
						A5($author$project$Practice$slider, 40, 200, model.A, $author$project$Practice$SetBpm, false)
					])),
				A2(
				$author$project$Practice$card,
				'Feel',
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
								A2($elm$html$Html$Attributes$style, 'margin-bottom', '2px')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								$author$project$Practice$feelName(model))
							])),
						A5($author$project$Practice$slider, 0, 100, model.u, $author$project$Practice$SetFeel, model.F === 2),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'display', 'flex'),
								A2($elm$html$Html$Attributes$style, 'justify-content', 'space-between'),
								A2($elm$html$Html$Attributes$style, 'font-size', '11px'),
								A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text('Straight')
									])),
								A2(
								$elm$html$Html$span,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text('Shuffle')
									]))
							]))
					])),
				A2(
				$author$project$Practice$card,
				'Key',
				_List_fromArray(
					[
						A3(
						$author$project$Practice$dropdown,
						$author$project$Practice$SetKey,
						$elm$core$String$fromInt(model.bk),
						A2(
							$elm$core$List$map,
							function (pc) {
								return _Utils_Tuple2(
									$elm$core$String$fromInt(pc),
									$author$project$Practice$noteName(pc));
							},
							A2($elm$core$List$range, 0, 11)))
					])),
				A2(
				$author$project$Practice$card,
				'Progression',
				_List_fromArray(
					[
						A3(
						$author$project$Practice$dropdown,
						$author$project$Practice$SetPreset,
						function () {
							var _v0 = model.N;
							switch (_v0.$) {
								case 0:
									var id = _v0.a;
									return id;
								case 1:
									return 'custom';
								default:
									return 'generated';
							}
						}(),
						_Utils_ap(
							A2(
								$elm$core$List$map,
								function (p) {
									return _Utils_Tuple2(
										p.an,
										$author$project$Practice$capitalize(p.r));
								},
								$author$project$Practice$presets),
							function () {
								var _v1 = model.N;
								switch (_v1.$) {
									case 1:
										return _List_fromArray(
											[
												_Utils_Tuple2('custom', 'Custom')
											]);
									case 2:
										return _List_fromArray(
											[
												_Utils_Tuple2('generated', 'Made up')
											]);
									default:
										return _List_Nil;
								}
							}()))
					])),
				A2(
				$author$project$Practice$card,
				'Bars',
				_List_fromArray(
					[
						A7(
						$author$project$Practice$stepper,
						'One bar fewer',
						'One bar more',
						n,
						_Utils_cmp(n, $author$project$Practice$minBars) > 0,
						_Utils_cmp(n, $author$project$Practice$maxBars) < 0,
						$author$project$Practice$SetCount(n - 1),
						$author$project$Practice$SetCount(n + 1))
					])),
				A2(
				$author$project$Practice$card,
				'Different chords',
				_List_fromArray(
					[
						A7(
						$author$project$Practice$stepper,
						'One chord type fewer',
						'One chord type more',
						variety,
						variety > 1,
						_Utils_cmp(
							variety,
							$author$project$Practice$maxVariety(n)) < 0,
						$author$project$Practice$Generate(variety - 1),
						$author$project$Practice$Generate(variety + 1)),
						A2(
						$elm$html$Html$button,
						A2(
							$elm$core$List$cons,
							$elm$html$Html$Events$onClick(
								$author$project$Practice$Generate(variety)),
							_Utils_ap(
								$author$project$Practice$btn(false),
								_List_fromArray(
									[
										A2($elm$html$Html$Attributes$style, 'margin-top', '5px')
									]))),
						_List_fromArray(
							[
								$elm$html$Html$text('Write me a new chart')
							]))
					]))
			]));
};
var $author$project$Practice$SetQuality = function (a) {
	return {$: 12, a: a};
};
var $author$project$Practice$ToggleMore = {$: 15};
var $author$project$Practice$editor = function (model) {
	var bar = A2($author$project$Practice$currentBarAt, model.Q, model);
	var qualButton = function (q) {
		var on = _Utils_eq(q, bar.h);
		var info = $author$project$Practice$qualInfo(q);
		return A2(
			$elm$html$Html$button,
			A2(
				$elm$core$List$cons,
				$elm$html$Html$Events$onClick(
					$author$project$Practice$SetQuality(q)),
				_Utils_ap(
					$author$project$Practice$btn(on),
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'display', 'inline-grid'),
							A2($elm$html$Html$Attributes$style, 'justify-items', 'start'),
							A2($elm$html$Html$Attributes$style, 'gap', '2px'),
							A2($elm$html$Html$Attributes$style, 'margin-bottom', '4px')
						]))),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '15px')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Practice$noteName(bar.d)),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'font-size', '10px'),
									A2($elm$html$Html$Attributes$style, 'vertical-align', '0.5em')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(info.aT)
								]))
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '11px'),
							A2($elm$html$Html$Attributes$style, 'opacity', '0.7')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(info.r)
						]))
				]));
	};
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'flex', '1 1 420px'),
				A2($elm$html$Html$Attributes$style, 'min-width', '0')
			]),
		_List_fromArray(
			[
				A2(
				$author$project$Practice$card,
				'Editing bar ' + ($elm$core$String$fromInt(model.Q + 1) + (' · ' + ($author$project$Practice$chordName(bar) + (' · ' + A2($author$project$Practice$numeral, model.bk, bar))))),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'font-size', '12px'),
								A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
								A2($elm$html$Html$Attributes$style, 'margin-bottom', '8px'),
								A2($elm$html$Html$Attributes$style, 'line-height', '1.5')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Click a bar to change its chord. ← → move between bars, ↑ ↓ change the note, with Shift the chord type. A–G name the note, M flips major and minor, Space plays and stops.')
							])),
						$author$project$Practice$caption('Note'),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'display', 'flex'),
								A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
								A2($elm$html$Html$Attributes$style, 'row-gap', '4px'),
								A2($elm$html$Html$Attributes$style, 'margin-bottom', '8px')
							]),
						A2(
							$elm$core$List$map,
							function (pc) {
								return A2(
									$elm$html$Html$button,
									A2(
										$elm$core$List$cons,
										$elm$html$Html$Events$onClick(
											$author$project$Practice$SetRoot(pc)),
										_Utils_ap(
											$author$project$Practice$btn(
												_Utils_eq(pc, bar.d)),
											_List_fromArray(
												[
													A2($elm$html$Html$Attributes$style, 'min-width', '40px')
												]))),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$author$project$Practice$noteName(pc))
										]));
							},
							A2($elm$core$List$range, 0, 11))),
						$author$project$Practice$caption('Chord'),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'display', 'flex'),
								A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap')
							]),
						A2(
							$elm$core$List$map,
							qualButton,
							A2(
								$elm$core$List$filter,
								A2(
									$elm$core$Basics$composeR,
									$author$project$Practice$qualInfo,
									function ($) {
										return $.aO;
									}),
								$author$project$Practice$qualities))),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Events$onClick($author$project$Practice$ToggleMore),
								A2(
								$elm$html$Html$Attributes$attribute,
								'aria-expanded',
								$author$project$Practice$boolString(model.D)),
								$elm$html$Html$Attributes$title('While this is shut, new charts use only major, minor and seventh chords'),
								A2($elm$html$Html$Attributes$style, 'border', '0'),
								A2($elm$html$Html$Attributes$style, 'background', 'none'),
								A2($elm$html$Html$Attributes$style, 'padding', '4px 0'),
								A2($elm$html$Html$Attributes$style, 'cursor', 'pointer'),
								A2($elm$html$Html$Attributes$style, 'font', 'inherit'),
								A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
								A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
								A2($elm$html$Html$Attributes$style, 'text-decoration', 'underline')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								model.D ? 'Fewer chord types ▴' : 'More chord types ▾')
							])),
						model.D ? A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'display', 'flex'),
								A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
								A2($elm$html$Html$Attributes$style, 'margin-top', '4px')
							]),
						A2(
							$elm$core$List$map,
							qualButton,
							A2(
								$elm$core$List$filter,
								A2(
									$elm$core$Basics$composeR,
									$author$project$Practice$qualInfo,
									A2(
										$elm$core$Basics$composeR,
										function ($) {
											return $.aO;
										},
										$elm$core$Basics$not)),
								$author$project$Practice$qualities))) : $elm$html$Html$text('')
					]))
			]));
};
var $author$project$Practice$SetMix = F2(
	function (a, b) {
		return {$: 16, a: a, b: b};
	});
var $author$project$Practice$mixer = function (model) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'flex', '0 1 260px'),
				A2($elm$html$Html$Attributes$style, 'min-width', '200px')
			]),
		_List_fromArray(
			[
				A2(
				$author$project$Practice$card,
				'Band',
				A2(
					$elm$core$List$map,
					function (_v0) {
						var c = _v0.a;
						var name = _v0.b;
						return A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'display', 'grid'),
									A2($elm$html$Html$Attributes$style, 'grid-template-columns', '56px 1fr'),
									A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
									A2($elm$html$Html$Attributes$style, 'gap', '8px')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											A2($elm$html$Html$Attributes$style, 'font-size', '12px'),
											A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(name)
										])),
									A5(
									$author$project$Practice$slider,
									0,
									100,
									A2($author$project$Practice$level, c, model.ah),
									$author$project$Practice$SetMix(c),
									false)
								]));
					},
					$author$project$Practice$channels))
			]));
};
var $author$project$Practice$ToggleListen = {$: 17};
var $author$project$Practice$heardNote = function (model) {
	var _v0 = _Utils_Tuple2(model.ag, model.av);
	if (_v0.a) {
		if (!_v0.b.$) {
			var pc = _v0.b.a;
			return A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'font-size', '22px'),
						A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
						A2($elm$html$Html$Attributes$style, 'min-width', '2.2ch'),
						A2($elm$html$Html$Attributes$style, 'text-align', 'center'),
						A2(
						$elm$html$Html$Attributes$style,
						'color',
						function () {
							var _v1 = A2($author$project$Practice$roleOf, model, pc);
							switch (_v1) {
								case 0:
									return 'var(--hit)';
								case 3:
									return 'var(--miss)';
								default:
									return 'var(--text)';
							}
						}())
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						$author$project$Practice$noteName(pc))
					]));
		} else {
			var _v2 = _v0.b;
			return A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'min-width', '2.2ch')
					]),
				_List_Nil);
		}
	} else {
		return $elm$html$Html$text('');
	}
};
var $elm$svg$Svg$rect = $elm$svg$Svg$trustedNode('rect');
var $elm$svg$Svg$Attributes$rx = _VirtualDom_attribute('rx');
var $elm$svg$Svg$Attributes$x = _VirtualDom_attribute('x');
var $elm$svg$Svg$Attributes$y = _VirtualDom_attribute('y');
var $author$project$Practice$playButton = function (model) {
	return A2(
		$elm$html$Html$button,
		_List_fromArray(
			[
				$elm$html$Html$Events$onClick($author$project$Practice$TogglePlay),
				A2(
				$elm$html$Html$Attributes$attribute,
				'aria-label',
				model._ ? 'Stop' : 'Play'),
				A2($elm$html$Html$Attributes$style, 'width', '44px'),
				A2($elm$html$Html$Attributes$style, 'height', '44px'),
				A2($elm$html$Html$Attributes$style, 'border-radius', '50%'),
				A2($elm$html$Html$Attributes$style, 'border', '0'),
				A2($elm$html$Html$Attributes$style, 'cursor', 'pointer'),
				A2($elm$html$Html$Attributes$style, 'display', 'grid'),
				A2($elm$html$Html$Attributes$style, 'place-items', 'center'),
				A2($elm$html$Html$Attributes$style, 'background', 'var(--btn-on-bg)'),
				A2($elm$html$Html$Attributes$style, 'color', 'var(--btn-on-text)'),
				A2(
				$elm$html$Html$Attributes$style,
				'box-shadow',
				model._ ? '0 0 0 3px var(--surface), 0 0 0 5px var(--btn-on-bg)' : 'none')
			]),
		_List_fromArray(
			[
				A2(
				$elm$svg$Svg$svg,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$viewBox('0 0 24 24'),
						$elm$svg$Svg$Attributes$width('20'),
						$elm$svg$Svg$Attributes$height('20'),
						$elm$svg$Svg$Attributes$fill('currentColor')
					]),
				_List_fromArray(
					[
						model._ ? A2(
						$elm$svg$Svg$rect,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$x('5'),
								$elm$svg$Svg$Attributes$y('5'),
								$elm$svg$Svg$Attributes$width('14'),
								$elm$svg$Svg$Attributes$height('14'),
								$elm$svg$Svg$Attributes$rx('1.5')
							]),
						_List_Nil) : A2(
						$elm$svg$Svg$path,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$d('M7 4v16l13-8z')
							]),
						_List_Nil)
					]))
			]));
};
var $author$project$Practice$status = function (model) {
	var _v0 = _Utils_Tuple2(model._, model.az);
	if (!_v0.a) {
		return _List_fromArray(
			[
				$elm$html$Html$text('Ready')
			]);
	} else {
		if (_v0.b.$ === 1) {
			var _v1 = _v0.b;
			return _List_fromArray(
				[
					$elm$html$Html$text('Counting in')
				]);
		} else {
			var ph = _v0.b.a;
			return _List_fromArray(
				[
					$elm$html$Html$text('Bar '),
					$author$project$Practice$strong(
					$elm$core$String$fromInt(
						$author$project$Practice$currentIndex(model) + 1)),
					$elm$html$Html$text(' · beat '),
					$author$project$Practice$strong(
					$elm$core$String$fromInt(ph.bg + 1)),
					$elm$html$Html$text(' · '),
					$author$project$Practice$strong(
					$author$project$Practice$chordName(
						$author$project$Practice$currentBar(model)))
				]);
		}
	}
};
var $author$project$Practice$transport = function (model) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'display', 'flex'),
				A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
				A2($elm$html$Html$Attributes$style, 'gap', '12px'),
				A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap')
			]),
		_List_fromArray(
			[
				$author$project$Practice$playButton(model),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
						A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
						A2($elm$html$Html$Attributes$style, 'gap', '8px'),
						A2($elm$html$Html$Attributes$style, 'font-size', '14px')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'width', '10px'),
								A2($elm$html$Html$Attributes$style, 'height', '10px'),
								A2($elm$html$Html$Attributes$style, 'border-radius', '50%'),
								A2(
								$elm$html$Html$Attributes$style,
								'background',
								model._ ? 'var(--btn-on-bg)' : 'var(--surface-bd)')
							]),
						_List_Nil),
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
								A2($elm$html$Html$Attributes$style, 'font-variant-numeric', 'tabular-nums')
							]),
						$author$project$Practice$status(model))
					])),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'flex', '1')
					]),
				_List_Nil),
				$elm$core$String$isEmpty(model.aP) ? $elm$html$Html$text('') : A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
						A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(model.aP)
					])),
				$author$project$Practice$heardNote(model),
				A2(
				$elm$html$Html$button,
				_Utils_ap(
					_List_fromArray(
						[
							$elm$html$Html$Events$onClick($author$project$Practice$ToggleListen),
							$elm$html$Html$Attributes$title('Listen through the microphone and flash red on notes outside the key'),
							A2(
							$elm$html$Html$Attributes$attribute,
							'aria-pressed',
							$author$project$Practice$boolString(model.ag))
						]),
					$author$project$Practice$btn(model.ag)),
				_List_fromArray(
					[
						$elm$html$Html$text(
						model.ag ? 'Listening' : 'Listen')
					]))
			]));
};
var $author$project$Practice$view = F2(
	function (maxWidth, model) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('no-print practice-panel'),
					A2($elm$html$Html$Attributes$style, 'background', 'var(--surface)'),
					A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--surface-bd)'),
					A2($elm$html$Html$Attributes$style, 'border-radius', '10px'),
					A2($elm$html$Html$Attributes$style, 'padding', '10px 12px 12px'),
					A2($elm$html$Html$Attributes$style, 'margin-bottom', '10px'),
					A2(
					$elm$html$Html$Attributes$style,
					'max-width',
					$elm$core$String$fromFloat(maxWidth) + 'px'),
					A2($elm$html$Html$Attributes$style, 'box-sizing', 'border-box'),
					A2($elm$html$Html$Attributes$style, 'display', 'grid'),
					A2($elm$html$Html$Attributes$style, 'gap', '10px')
				]),
			_List_fromArray(
				[
					$author$project$Practice$transport(model),
					$author$project$Practice$controls(model),
					$author$project$Practice$chart(model),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'display', 'flex'),
							A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
							A2($elm$html$Html$Attributes$style, 'gap', '10px')
						]),
					_List_fromArray(
						[
							$author$project$Practice$editor(model),
							$author$project$Practice$mixer(model)
						]))
				]));
	});
var $author$project$Main$cagedShapeNames = _List_fromArray(
	['C', 'A', 'G', 'E', 'D']);
var $author$project$Main$hueless = function (board) {
	return !(!board.s);
};
var $author$project$Main$isDiagonal = function (scale) {
	if (scale.$ === 61) {
		return true;
	} else {
		return $author$project$Main$isArpeggio(scale);
	}
};
var $author$project$Main$isLassoedBoard = function (board) {
	return $author$project$Main$isLassoed(board.a) || (!_Utils_eq(board.af, $elm$core$Maybe$Nothing));
};
var $author$project$Main$isPlain = function (scale) {
	if (scale.$ === 62) {
		return true;
	} else {
		return false;
	}
};
var $author$project$Main$legendBlank = function (lbl) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
				A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
				A2($elm$html$Html$Attributes$style, 'gap', '6px')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'display', 'inline-block'),
						A2($elm$html$Html$Attributes$style, 'width', '16px'),
						A2($elm$html$Html$Attributes$style, 'height', '16px'),
						A2($elm$html$Html$Attributes$style, 'box-sizing', 'border-box'),
						A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--surface-bd)'),
						A2($elm$html$Html$Attributes$style, 'border-radius', '3px')
					]),
				_List_Nil),
				$elm$html$Html$text(lbl)
			]));
};
var $author$project$Main$legendChip = F2(
	function (color, lbl) {
		return A2(
			$elm$html$Html$span,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'gap', '6px')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'display', 'inline-block'),
							A2($elm$html$Html$Attributes$style, 'width', '16px'),
							A2($elm$html$Html$Attributes$style, 'height', '16px'),
							A2($elm$html$Html$Attributes$style, 'background', color),
							A2($elm$html$Html$Attributes$style, 'border', '1px solid ' + color),
							A2($elm$html$Html$Attributes$style, 'border-radius', '3px'),
							A2($elm$html$Html$Attributes$style, 'opacity', '0.75')
						]),
					_List_Nil),
					$elm$html$Html$text(lbl)
				]));
	});
var $author$project$Main$offStringOpacity = 0.25;
var $author$project$Main$legendFade = function (lbl) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
				A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
				A2($elm$html$Html$Attributes$style, 'gap', '6px')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'display', 'inline-block'),
						A2($elm$html$Html$Attributes$style, 'width', '16px'),
						A2($elm$html$Html$Attributes$style, 'height', '16px'),
						A2($elm$html$Html$Attributes$style, 'box-sizing', 'border-box'),
						A2($elm$html$Html$Attributes$style, 'background', 'var(--note-bg)'),
						A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--note-bd)'),
						A2($elm$html$Html$Attributes$style, 'border-radius', '50%'),
						A2(
						$elm$html$Html$Attributes$style,
						'opacity',
						$elm$core$String$fromFloat($author$project$Main$offStringOpacity))
					]),
				_List_Nil),
				$elm$html$Html$text(lbl)
			]));
};
var $author$project$Main$legendGroup = function (children) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
				A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
				A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
				A2($elm$html$Html$Attributes$style, 'gap', '18px')
			]),
		children);
};
var $author$project$Main$legendMarker = F3(
	function (hueless_, kind, lbl) {
		var pcGradient = hueless_ ? 'var(--note-bg)' : 'linear-gradient(135deg, var(--pc-0), var(--pc-7), var(--pc-4))';
		var common = _List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'display', 'inline-block'),
				A2($elm$html$Html$Attributes$style, 'width', '16px'),
				A2($elm$html$Html$Attributes$style, 'height', '16px'),
				A2($elm$html$Html$Attributes$style, 'box-sizing', 'border-box')
			]);
		var marker = function () {
			switch (kind) {
				case 'square-dark':
					return A2(
						$elm$html$Html$span,
						_Utils_ap(
							common,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'background', 'var(--root-bg)'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '2px')
								])),
						_List_Nil);
				case 'circle-dashed':
					return A2(
						$elm$html$Html$span,
						_Utils_ap(
							common,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'background', 'var(--note-bg)'),
									A2($elm$html$Html$Attributes$style, 'border', '1.8px dashed var(--chord-bd)'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '50%')
								])),
						_List_Nil);
				case 'circle-dotted':
					return A2(
						$elm$html$Html$span,
						_Utils_ap(
							common,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'background', 'var(--note-bg)'),
									A2($elm$html$Html$Attributes$style, 'border', '1.8px dotted var(--chord-bd)'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '50%')
								])),
						_List_Nil);
				case 'square-pc':
					return A2(
						$elm$html$Html$span,
						_Utils_ap(
							common,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'background', pcGradient),
									A2($elm$html$Html$Attributes$style, 'border', '2px solid var(--nut)'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '2px')
								])),
						_List_Nil);
				case 'circle-pc':
					return A2(
						$elm$html$Html$span,
						_Utils_ap(
							common,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'background', pcGradient),
									A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--note-bd)'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '50%')
								])),
						_List_Nil);
				case 'circle-pc-dashed':
					return A2(
						$elm$html$Html$span,
						_Utils_ap(
							common,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'background', pcGradient),
									A2($elm$html$Html$Attributes$style, 'border', '2px dashed var(--chord-bd)'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '50%')
								])),
						_List_Nil);
				case 'circle-pc-dotted':
					return A2(
						$elm$html$Html$span,
						_Utils_ap(
							common,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'background', pcGradient),
									A2($elm$html$Html$Attributes$style, 'border', '2px dotted var(--chord-bd)'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '50%')
								])),
						_List_Nil);
				case 'circle-pc-double':
					return A2(
						$elm$html$Html$span,
						_Utils_ap(
							common,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'background', pcGradient),
									A2($elm$html$Html$Attributes$style, 'border', '1.6px dashed var(--chord-bd)'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '50%'),
									A2($elm$html$Html$Attributes$style, 'opacity', '0.6')
								])),
						_List_Nil);
				case 'circle-double':
					return A2(
						$elm$html$Html$span,
						_Utils_ap(
							common,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'background', 'var(--note-bg)'),
									A2($elm$html$Html$Attributes$style, 'border', '1.5px dashed var(--chord-bd)'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '50%'),
									A2($elm$html$Html$Attributes$style, 'opacity', '0.5')
								])),
						_List_Nil);
				default:
					return A2(
						$elm$html$Html$span,
						_Utils_ap(
							common,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'background', 'var(--note-bg)'),
									A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--note-bd)'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '50%'),
									A2($elm$html$Html$Attributes$style, 'opacity', '0.5')
								])),
						_List_Nil);
			}
		}();
		return A2(
			$elm$html$Html$span,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'gap', '6px')
				]),
			_List_fromArray(
				[
					marker,
					$elm$html$Html$text(lbl)
				]));
	});
var $elm$svg$Svg$clipPath = $elm$svg$Svg$trustedNode('clipPath');
var $elm$svg$Svg$Attributes$clipPath = _VirtualDom_attribute('clip-path');
var $elm$svg$Svg$g = $elm$svg$Svg$trustedNode('g');
var $elm$core$List$append = F2(
	function (xs, ys) {
		if (!ys.b) {
			return xs;
		} else {
			return A3($elm$core$List$foldr, $elm$core$List$cons, ys, xs);
		}
	});
var $elm$core$List$concat = function (lists) {
	return A3($elm$core$List$foldr, $elm$core$List$append, _List_Nil, lists);
};
var $elm$core$List$concatMap = F2(
	function (f, list) {
		return $elm$core$List$concat(
			A2($elm$core$List$map, f, list));
	});
var $author$project$Main$stringSpacing = 36;
var $author$project$Main$hatchTexture = F3(
	function (b, _v0, _v1) {
		var ox = _v0.a;
		var oy = _v0.b;
		var _v2 = _v1.a;
		var xa = _v2.a;
		var xb = _v2.b;
		var _v3 = _v1.b;
		var ya = _v3.a;
		var yb = _v3.b;
		var wy = $author$project$Main$stringSpacing / 4;
		var wx = $author$project$Main$fretWidth / 6;
		var v = function (a) {
			return (a - oy) / wy;
		};
		var u = function (a) {
			return (a - ox) / wx;
		};
		var top = ya - wy;
		var stroked = _List_fromArray(
			[
				$elm$svg$Svg$Attributes$fill('none'),
				$elm$svg$Svg$Attributes$stroke('var(--text)'),
				$elm$svg$Svg$Attributes$strokeWidth('0.9')
			]);
		var odds = F3(
			function (a, z, step) {
				return A2(
					$elm$core$List$map,
					function (n) {
						return n * step;
					},
					A2(
						$elm$core$List$filter,
						function (n) {
							return A2($elm$core$Basics$modBy, 2, n) === 1;
						},
						A2(
							$elm$core$List$range,
							$elm$core$Basics$floor(a / step),
							$elm$core$Basics$ceiling(z / step))));
			});
		var num = $elm$core$String$fromFloat;
		var cross = F2(
			function (a, _v6) {
				var x = _v6.a;
				var y = _v6.b;
				return 'M' + (num(x - a) + (' ' + (num(y - a) + (' L' + (num(x + a) + (' ' + (num(y + a) + (' M' + (num(x + a) + (' ' + (num(y - a) + (' L' + (num(x - a) + (' ' + (num(y + a) + ' ')))))))))))))));
			});
		var circle = F2(
			function (r, _v5) {
				var x = _v5.a;
				var y = _v5.b;
				return 'M' + (num(x - r) + (' ' + (num(y) + (' a' + (num(r) + (' ' + (num(r) + (' 0 1 0 ' + (num(2 * r) + (' 0' + (' a' + (num(r) + (' ' + (num(r) + (' 0 1 0 ' + (num((-2) * r) + ' 0Z '))))))))))))))));
			});
		var bottom = yb + wy;
		var lines = F2(
			function (x, cs) {
				return A2(
					$elm$svg$Svg$path,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$d(
							$elm$core$String$concat(
								A2(
									$elm$core$List$map,
									function (c) {
										return 'M' + (num(
											A2(x, c, top)) + (' ' + (num(top) + (' L' + (num(
											A2(x, c, bottom)) + (' ' + (num(bottom) + ' ')))))));
									},
									cs))),
							$elm$svg$Svg$Attributes$stroke('var(--text)'),
							$elm$svg$Svg$Attributes$strokeWidth('1'),
							$elm$svg$Svg$Attributes$fill('none')
						]),
					_List_Nil);
			});
		var marks = A2(
			$elm$core$List$concatMap,
			function (x) {
				return A2(
					$elm$core$List$map,
					function (y) {
						return _Utils_Tuple2(ox + x, oy + y);
					},
					A3(odds, top - oy, bottom - oy, wy / 2));
			},
			A3(odds, (xa - wx) - ox, (xb + wx) - ox, wx / 2));
		var markPath = F2(
			function (draw, attrs) {
				return A2(
					$elm$svg$Svg$path,
					A2(
						$elm$core$List$cons,
						$elm$svg$Svg$Attributes$d(
							$elm$core$String$concat(
								A2($elm$core$List$map, draw, marks))),
						attrs),
					_List_Nil);
			});
		switch (b) {
			case 2:
				return A2(
					lines,
					F2(
						function (c, y) {
							return ox + (wx * (c - v(y)));
						}),
					A2(
						$elm$core$List$range,
						$elm$core$Basics$floor(
							u(xa) + v(top)),
						$elm$core$Basics$ceiling(
							u(xb) + v(bottom))));
			case 5:
				return A2(
					lines,
					F2(
						function (c, y) {
							return ox + (wx * (c + v(y)));
						}),
					A2(
						$elm$core$List$range,
						$elm$core$Basics$floor(
							u(xa) - v(bottom)),
						$elm$core$Basics$ceiling(
							u(xb) - v(top))));
			case 1:
				return A2(
					markPath,
					circle(1.55),
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$fill('var(--text)')
						]));
			case 3:
				return A2(
					markPath,
					circle(2.3),
					stroked);
			default:
				return A2(
					markPath,
					cross(1.4),
					stroked);
		}
	});
var $elm$svg$Svg$Attributes$id = _VirtualDom_attribute('id');
var $elm$svg$Svg$Attributes$transform = _VirtualDom_attribute('transform');
var $author$project$Main$hatchChip = F3(
	function (round, b, lbl) {
		var shape = _Utils_ap(
			_List_fromArray(
				[
					$elm$svg$Svg$Attributes$x('1'),
					$elm$svg$Svg$Attributes$y('1'),
					$elm$svg$Svg$Attributes$width('14'),
					$elm$svg$Svg$Attributes$height('14')
				]),
			round ? _List_fromArray(
				[
					$elm$svg$Svg$Attributes$rx('7')
				]) : _List_fromArray(
				[
					$elm$svg$Svg$Attributes$rx('2')
				]));
		var id = 'legend-hatch-' + $elm$core$String$fromInt(b);
		return A2(
			$elm$html$Html$span,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'gap', '6px')
				]),
			_List_fromArray(
				[
					A2(
					$elm$svg$Svg$svg,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$width('16'),
							$elm$svg$Svg$Attributes$height('16'),
							$elm$svg$Svg$Attributes$viewBox('0 0 16 16')
						]),
					_List_fromArray(
						[
							A2(
							$elm$svg$Svg$clipPath,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$id(id)
								]),
							_List_fromArray(
								[
									A2($elm$svg$Svg$rect, shape, _List_Nil)
								])),
							A2(
							$elm$svg$Svg$g,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$clipPath('url(#' + (id + ')'))
								]),
							_List_fromArray(
								[
									A2(
									$elm$svg$Svg$g,
									_List_fromArray(
										[
											$elm$svg$Svg$Attributes$transform(
											'translate(' + ($elm$core$String$fromFloat(8 - ($author$project$Main$fretWidth / 4)) + (' ' + ($elm$core$String$fromFloat(8 - ($author$project$Main$stringSpacing / 4)) + ') scale(0.5)'))))
										]),
									_List_fromArray(
										[
											A3(
											$author$project$Main$hatchTexture,
											b,
											_Utils_Tuple2(0, 0),
											_Utils_Tuple2(
												_Utils_Tuple2(0, $author$project$Main$fretWidth),
												_Utils_Tuple2(0, $author$project$Main$stringSpacing)))
										]))
								])),
							A2(
							$elm$svg$Svg$rect,
							_Utils_ap(
								shape,
								A2(
									$elm$core$List$cons,
									$elm$svg$Svg$Attributes$fill('none'),
									round ? _List_fromArray(
										[
											$elm$svg$Svg$Attributes$stroke('var(--text-strong)'),
											$elm$svg$Svg$Attributes$strokeWidth('2')
										]) : _List_fromArray(
										[
											$elm$svg$Svg$Attributes$stroke('var(--surface-bd)'),
											$elm$svg$Svg$Attributes$strokeWidth('1')
										]))),
							_List_Nil)
						])),
					$elm$html$Html$text(lbl)
				]));
	});
var $author$project$Main$inversionColor = F2(
	function (muted, inv) {
		if (muted) {
			return 'var(--inv-off)';
		} else {
			switch (inv) {
				case 0:
					return 'var(--inv-1)';
				case 1:
					return 'var(--inv-2)';
				case 2:
					return 'var(--inv-3)';
				case 3:
					return 'var(--inv-4)';
				default:
					return 'var(--inv-5)';
			}
		}
	});
var $author$project$Main$isMono = function (board) {
	return board.s === 1;
};
var $author$project$Main$legendRing = F2(
	function (board, _v0) {
		var inv = _v0.a;
		var lbl = _v0.b;
		return $author$project$Main$isMono(board) ? A3($author$project$Main$hatchChip, true, inv + 1, lbl) : A2(
			$elm$html$Html$span,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'gap', '6px')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'display', 'inline-block'),
							A2($elm$html$Html$Attributes$style, 'width', '16px'),
							A2($elm$html$Html$Attributes$style, 'height', '16px'),
							A2($elm$html$Html$Attributes$style, 'box-sizing', 'border-box'),
							A2(
							$elm$html$Html$Attributes$style,
							'border',
							'3px solid ' + A2($author$project$Main$inversionColor, false, inv)),
							A2($elm$html$Html$Attributes$style, 'border-radius', '8px')
						]),
					_List_Nil),
					$elm$html$Html$text(lbl)
				]));
	});
var $author$project$Main$boxColor = function (b) {
	switch (b) {
		case 1:
			return 'var(--box-1)';
		case 2:
			return 'var(--box-2)';
		case 3:
			return 'var(--box-3)';
		case 4:
			return 'var(--box-4)';
		case 5:
			return 'var(--box-5)';
		default:
			return 'var(--surface-bd)';
	}
};
var $author$project$Main$legendSwatch = F2(
	function (board, _v0) {
		var b = _v0.a;
		var lbl = _v0.b;
		return $author$project$Main$isMono(board) ? A3($author$project$Main$hatchChip, false, b, lbl) : A2(
			$author$project$Main$legendChip,
			$author$project$Main$boxColor(b),
			lbl);
	});
var $author$project$Main$legendText = function (s) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
				A2($elm$html$Html$Attributes$style, 'color', 'var(--text-strong)')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(s)
			]));
};
var $elm$core$List$maximum = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(
			A3($elm$core$List$foldl, $elm$core$Basics$max, x, xs));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Main$gripHeight = function (grip) {
	return A2(
		$elm$core$Maybe$withDefault,
		0,
		$elm$core$List$maximum(
			A2($elm$core$List$map, $elm$core$Tuple$first, grip.q)));
};
var $author$project$Main$powerGrip = function (scale) {
	switch (scale.$) {
		case 49:
			return {
				ab: 7,
				q: _List_fromArray(
					[
						_Utils_Tuple2(2, 12),
						_Utils_Tuple2(1, 5),
						_Utils_Tuple2(0, 0)
					])
			};
		case 50:
			return {
				ab: 0,
				q: _List_fromArray(
					[
						_Utils_Tuple2(2, 12),
						_Utils_Tuple2(1, 6),
						_Utils_Tuple2(0, 0)
					])
			};
		case 51:
			return {
				ab: 0,
				q: _List_fromArray(
					[
						_Utils_Tuple2(3, 19),
						_Utils_Tuple2(2, 12),
						_Utils_Tuple2(1, 7),
						_Utils_Tuple2(0, 0)
					])
			};
		case 52:
			return {
				ab: 0,
				q: _List_fromArray(
					[
						_Utils_Tuple2(2, 14),
						_Utils_Tuple2(1, 7),
						_Utils_Tuple2(0, 0)
					])
			};
		case 53:
			return {
				ab: 7,
				q: _List_fromArray(
					[
						_Utils_Tuple2(1, 5),
						_Utils_Tuple2(0, 0)
					])
			};
		case 54:
			return {
				ab: 0,
				q: _List_fromArray(
					[
						_Utils_Tuple2(2, 9),
						_Utils_Tuple2(0, 0)
					])
			};
		case 55:
			return {
				ab: 0,
				q: _List_fromArray(
					[
						_Utils_Tuple2(2, 12),
						_Utils_Tuple2(0, 0)
					])
			};
		default:
			return {
				ab: 0,
				q: _List_fromArray(
					[
						_Utils_Tuple2(2, 12),
						_Utils_Tuple2(1, 7),
						_Utils_Tuple2(0, 0)
					])
			};
	}
};
var $author$project$Main$powerBassStrings = F2(
	function (tuning, scale) {
		return $elm$core$List$reverse(
			A2(
				$elm$core$List$range,
				1 + $author$project$Main$gripHeight(
					$author$project$Main$powerGrip(scale)),
				$author$project$Main$stringCount(tuning)));
	});
var $author$project$Main$powerColor = F2(
	function (tuning, bass) {
		return A2(
			$elm$core$Basics$modBy,
			5,
			$author$project$Main$stringCount(tuning) - bass);
	});
var $author$project$Main$noteName = function (n) {
	var _v0 = A2($elm$core$Basics$modBy, 12, n);
	switch (_v0) {
		case 0:
			return 'C';
		case 1:
			return 'C\u266F';
		case 2:
			return 'D';
		case 3:
			return 'D\u266F';
		case 4:
			return 'E';
		case 5:
			return 'F';
		case 6:
			return 'F\u266F';
		case 7:
			return 'G';
		case 8:
			return 'G\u266F';
		case 9:
			return 'A';
		case 10:
			return 'A\u266F';
		case 11:
			return 'B';
		default:
			return '';
	}
};
var $author$project$Main$stringLabel = F2(
	function (tuning, s) {
		return $elm$core$String$fromInt(s) + (' (' + ($author$project$Main$noteName(
			A2($author$project$Main$openString, tuning, s)) + ')'));
	});
var $author$project$Main$pickTone = F5(
	function (base, intervals, fromBase, a, b) {
		var _v0 = _Utils_Tuple2(
			A2($elm$core$List$member, a, intervals),
			A2($elm$core$List$member, b, intervals));
		if (_v0.a) {
			if (!_v0.b) {
				return a;
			} else {
				return fromBase;
			}
		} else {
			if (_v0.b) {
				return b;
			} else {
				return -1;
			}
		}
	});
var $author$project$Main$thirdOf = function (scale) {
	thirdOf:
	while (true) {
		switch (scale.$) {
			case 0:
				return 4;
			case 1:
				return 3;
			case 2:
				return 4;
			case 3:
				return 4;
			case 8:
				return 3;
			case 4:
				return 3;
			case 7:
				return 4;
			case 5:
				return 3;
			case 6:
				return 4;
			case 9:
				return 3;
			case 10:
				return 3;
			case 11:
				return 4;
			case 12:
				return 3;
			case 13:
				return 4;
			case 14:
				return 3;
			case 15:
				return 3;
			case 16:
				return 4;
			case 17:
				return 4;
			case 18:
				return 3;
			case 19:
				return 3;
			case 20:
				return 4;
			case 21:
				return 4;
			case 22:
				return 3;
			case 23:
				return 4;
			case 24:
				return 4;
			case 25:
				return 4;
			case 26:
				return 3;
			case 27:
				return 4;
			case 28:
				return 3;
			case 29:
				return 4;
			case 30:
				return 4;
			case 31:
				return 3;
			case 32:
				return 3;
			case 33:
				return -1;
			case 34:
				return -1;
			case 35:
				return -1;
			case 36:
				return -1;
			case 37:
				return 4;
			case 38:
				return 3;
			case 39:
				return 3;
			case 40:
				return 4;
			case 41:
				return -1;
			case 42:
				return -1;
			case 43:
				return 4;
			case 44:
				return 3;
			case 45:
				return 4;
			case 46:
				return 4;
			case 47:
				return 3;
			case 48:
				return -1;
			case 49:
				return -1;
			case 50:
				return -1;
			case 51:
				return -1;
			case 52:
				return -1;
			case 53:
				return -1;
			case 54:
				return -1;
			case 55:
				return -1;
			case 56:
				return 4;
			case 57:
				return 4;
			case 58:
				return 3;
			case 59:
				return 3;
			case 60:
				return 3;
			case 61:
				var base = scale.a;
				var $temp$scale = base;
				scale = $temp$scale;
				continue thirdOf;
			case 62:
				var base = scale.a;
				var $temp$scale = base;
				scale = $temp$scale;
				continue thirdOf;
			default:
				var base = scale.a;
				var intervals = scale.b;
				return A5(
					$author$project$Main$pickTone,
					base,
					intervals,
					$author$project$Main$thirdOf(base),
					3,
					4);
		}
	}
};
var $author$project$Main$triadMiddle = function (scale) {
	switch (scale.$) {
		case 41:
			return '2nd';
		case 42:
			return '4th';
		default:
			return '3rd';
	}
};
var $author$project$Main$viewLegend = function (board) {
	var tones = _Utils_eq(board.a, $author$project$Main$Blank) ? _List_Nil : ($author$project$Main$isChromatic(board.a) ? _Utils_ap(
		_List_fromArray(
			[
				$author$project$Main$legendText('Tones:'),
				A3(
				$author$project$Main$legendMarker,
				$author$project$Main$hueless(board),
				'square-pc',
				'Root'),
				A3(
				$author$project$Main$legendMarker,
				$author$project$Main$hueless(board),
				'circle-pc-dashed',
				_Utils_eq(board.a, $author$project$Main$ChromaticMajor) ? '3rd' : '♭3'),
				A3(
				$author$project$Main$legendMarker,
				$author$project$Main$hueless(board),
				'circle-pc-dotted',
				'5th'),
				A3(
				$author$project$Main$legendMarker,
				$author$project$Main$hueless(board),
				'circle-pc-double',
				_Utils_eq(board.a, $author$project$Main$ChromaticMajor) ? '7th' : '♭7'),
				A3(
				$author$project$Main$legendMarker,
				$author$project$Main$hueless(board),
				'circle-pc',
				'other')
			]),
		$author$project$Main$hueless(board) ? _List_Nil : _List_fromArray(
			[
				$author$project$Main$legendText('hue = note')
			])) : ($author$project$Main$isTriad(board.a) ? _List_fromArray(
		[
			$author$project$Main$legendText('Tones:'),
			A3(
			$author$project$Main$legendMarker,
			$author$project$Main$hueless(board),
			'square-dark',
			'Root'),
			_Utils_eq(
			$author$project$Main$thirdOf(board.a),
			-1) ? A3(
			$author$project$Main$legendMarker,
			$author$project$Main$hueless(board),
			'circle-plain',
			$author$project$Main$triadMiddle(board.a)) : A3(
			$author$project$Main$legendMarker,
			$author$project$Main$hueless(board),
			'circle-dashed',
			'3rd'),
			A3(
			$author$project$Main$legendMarker,
			$author$project$Main$hueless(board),
			'circle-dotted',
			'5th')
		]) : ($author$project$Main$isPowerChord(board.a) ? A2(
		$elm$core$List$cons,
		$author$project$Main$legendText('Tones:'),
		A2(
			$elm$core$List$cons,
			A3(
				$author$project$Main$legendMarker,
				$author$project$Main$hueless(board),
				'square-dark',
				'Root'),
			function () {
				var _v4 = board.a;
				switch (_v4.$) {
					case 55:
						return _List_Nil;
					case 50:
						return _List_fromArray(
							[
								A3(
								$author$project$Main$legendMarker,
								$author$project$Main$hueless(board),
								'circle-dotted',
								'♭5')
							]);
					case 52:
						return _List_fromArray(
							[
								A3(
								$author$project$Main$legendMarker,
								$author$project$Main$hueless(board),
								'circle-dotted',
								'5th'),
								A3(
								$author$project$Main$legendMarker,
								$author$project$Main$hueless(board),
								'circle-plain',
								'9th')
							]);
					case 54:
						return _List_fromArray(
							[
								A3(
								$author$project$Main$legendMarker,
								$author$project$Main$hueless(board),
								'circle-plain',
								'6th')
							]);
					default:
						return _List_fromArray(
							[
								A3(
								$author$project$Main$legendMarker,
								$author$project$Main$hueless(board),
								'circle-dotted',
								'5th')
							]);
				}
			}())) : _List_fromArray(
		[
			$author$project$Main$legendText('Tones:'),
			A3(
			$author$project$Main$legendMarker,
			$author$project$Main$hueless(board),
			'square-dark',
			'Root'),
			A3(
			$author$project$Main$legendMarker,
			$author$project$Main$hueless(board),
			'circle-dashed',
			'3rd'),
			A3(
			$author$project$Main$legendMarker,
			$author$project$Main$hueless(board),
			'circle-dotted',
			'5th'),
			A3(
			$author$project$Main$legendMarker,
			$author$project$Main$hueless(board),
			'circle-double',
			'7th'),
			A3(
			$author$project$Main$legendMarker,
			$author$project$Main$hueless(board),
			'circle-plain',
			'other')
		]))));
	var strings = function () {
		var _v3 = board.y;
		if (_v3.$ === 1) {
			return _List_Nil;
		} else {
			var s = _v3.a;
			return _List_fromArray(
				[
					_List_fromArray(
					[
						$author$project$Main$legendFade(
						'off string ' + A2($author$project$Main$stringLabel, board.b, s))
					])
				]);
		}
	}();
	var highlightChip = function () {
		var _v1 = board.v;
		if (_v1.$ === 1) {
			return _List_Nil;
		} else {
			var _v2 = _v1.a;
			var lo = _v2.a;
			var hi = _v2.b;
			return _List_fromArray(
				[
					_List_fromArray(
					[
						((!(!board.s)) ? $author$project$Main$legendBlank : $author$project$Main$legendChip('var(--box-off)'))(
						'outside frets ' + ($elm$core$String$fromInt(lo) + ('–' + $elm$core$String$fromInt(hi))))
					])
				]);
		}
	}();
	var highlight = function () {
		var _v0 = board.v;
		if (_v0.$ === 1) {
			return _List_Nil;
		} else {
			return ((board.s === 2) && (!$author$project$Main$isLassoedBoard(board))) ? _List_Nil : highlightChip;
		}
	}();
	var boxes = ((_Utils_eq(board.af, $elm$core$Maybe$Nothing) && ($author$project$Main$isChromatic(board.a) || $author$project$Main$isPlain(board.a))) || (board.s === 2)) ? _List_Nil : (($author$project$Main$isCagedChord(board.a) || (!_Utils_eq(board.af, $elm$core$Maybe$Nothing))) ? A2(
		$elm$core$List$cons,
		$author$project$Main$legendText('Shapes:'),
		A2(
			$elm$core$List$map,
			$author$project$Main$legendRing(board),
			A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, $author$project$Main$cagedShapeNames))) : ($author$project$Main$isPowerChord(board.a) ? A2(
		$elm$core$List$cons,
		$author$project$Main$legendText(
			($author$project$Main$powerGrip(board.a).ab === 7) ? '5th on string:' : 'Root on string:'),
		A2(
			$elm$core$List$map,
			function (s) {
				return A2(
					$author$project$Main$legendRing,
					board,
					_Utils_Tuple2(
						A2($author$project$Main$powerColor, board.b, s),
						A2($author$project$Main$stringLabel, board.b, s)));
			},
			A2($author$project$Main$powerBassStrings, board.b, board.a))) : ($author$project$Main$isTriad(board.a) ? A2(
		$elm$core$List$cons,
		$author$project$Main$legendText('Bass note:'),
		A2(
			$elm$core$List$map,
			$author$project$Main$legendRing(board),
			_List_fromArray(
				[
					_Utils_Tuple2(0, 'root'),
					_Utils_Tuple2(
					1,
					$author$project$Main$triadMiddle(board.a) + ' (1st inv)'),
					_Utils_Tuple2(2, '5th (2nd inv)')
				]))) : ($author$project$Main$isDiagonal(board.a) ? A2(
		$elm$core$List$cons,
		$author$project$Main$legendText('Patterns:'),
		A2(
			$elm$core$List$map,
			$author$project$Main$legendSwatch(board),
			_List_fromArray(
				[
					_Utils_Tuple2(1, '1'),
					_Utils_Tuple2(2, '2')
				]))) : A2(
		$elm$core$List$cons,
		$author$project$Main$legendText('Boxes:'),
		A2(
			$elm$core$List$map,
			$author$project$Main$legendSwatch(board),
			_List_fromArray(
				[
					_Utils_Tuple2(1, '1'),
					_Utils_Tuple2(2, '2'),
					_Utils_Tuple2(3, '3'),
					_Utils_Tuple2(4, '4'),
					_Utils_Tuple2(5, '5')
				])))))));
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'margin-top', '16px'),
				A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
				A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
				A2($elm$html$Html$Attributes$style, 'display', 'flex'),
				A2($elm$html$Html$Attributes$style, 'gap', '18px'),
				A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
				A2($elm$html$Html$Attributes$style, 'align-items', 'center')
			]),
		A2(
			$elm$core$List$map,
			$author$project$Main$legendGroup,
			_Utils_ap(
				$elm$core$List$isEmpty(boxes) ? _List_Nil : _List_fromArray(
					[boxes]),
				A2(
					$elm$core$List$filter,
					A2($elm$core$Basics$composeL, $elm$core$Basics$not, $elm$core$List$isEmpty),
					A2(
						$elm$core$List$cons,
						tones,
						_Utils_ap(highlight, strings))))));
};
var $author$project$Main$indexAfterMove = F3(
	function (from, to, i) {
		return _Utils_eq(i, from) ? to : (((_Utils_cmp(from, to) < 0) && ((_Utils_cmp(i, from) > 0) && (_Utils_cmp(i, to) < 1))) ? (i - 1) : (((_Utils_cmp(to, from) < 0) && ((_Utils_cmp(i, to) > -1) && (_Utils_cmp(i, from) < 0))) ? (i + 1) : i));
	});
var $author$project$Main$displayIndexOf = F2(
	function (model, i) {
		var _v0 = model.X;
		if (_v0.$ === 1) {
			return i;
		} else {
			var drag = _v0.a;
			return A3($author$project$Main$indexAfterMove, drag.aS, drag.aB, i);
		}
	});
var $author$project$Main$committedIndexOf = F2(
	function (model, i) {
		return A2(
			$elm$core$Maybe$withDefault,
			i,
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (j) {
						return _Utils_eq(
							A2($author$project$Main$displayIndexOf, model, j),
							i);
					},
					A2(
						$elm$core$List$range,
						0,
						$elm$core$List$length(model.e) - 1))));
	});
var $author$project$Main$DragStart = F3(
	function (a, b, c) {
		return {$: 20, a: a, b: b, c: c};
	});
var $author$project$Main$dragStartDecoder = function (i) {
	return A3(
		$elm$json$Json$Decode$map2,
		$author$project$Main$DragStart(i),
		$author$project$Main$clientY,
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$at,
					_List_fromArray(
						['currentTarget', 'parentElement', 'offsetHeight']),
					$elm$json$Json$Decode$float),
					$elm$json$Json$Decode$succeed(220)
				])));
};
var $author$project$Main$gripDot = F2(
	function (x, y) {
		return A2(
			$elm$svg$Svg$circle,
			_List_fromArray(
				[
					$elm$svg$Svg$Attributes$cx(
					$elm$core$String$fromInt(x)),
					$elm$svg$Svg$Attributes$cy(
					$elm$core$String$fromInt(y)),
					$elm$svg$Svg$Attributes$r('1.5')
				]),
			_List_Nil);
	});
var $author$project$Main$dragHandle = function (i) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('no-print'),
				A2(
				$elm$html$Html$Events$on,
				'pointerdown',
				$author$project$Main$dragStartDecoder(i)),
				A2(
				$elm$html$Html$Events$on,
				'pointermove',
				A2($elm$json$Json$Decode$map, $author$project$Main$DragMove, $author$project$Main$clientY)),
				A2(
				$elm$html$Html$Events$on,
				'pointerup',
				$elm$json$Json$Decode$succeed($author$project$Main$DragEnd)),
				A2(
				$elm$html$Html$Events$on,
				'pointercancel',
				$elm$json$Json$Decode$succeed($author$project$Main$DragEnd)),
				$elm$html$Html$Attributes$title('Drag to reorder'),
				A2($elm$html$Html$Attributes$style, 'flex', '0 0 auto'),
				A2($elm$html$Html$Attributes$style, 'padding', '8px 4px'),
				A2($elm$html$Html$Attributes$style, 'cursor', 'grab'),
				A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
				A2($elm$html$Html$Attributes$style, 'line-height', '0'),
				A2($elm$html$Html$Attributes$style, 'touch-action', 'none'),
				A2($elm$html$Html$Attributes$style, 'user-select', 'none')
			]),
		_List_fromArray(
			[
				A2(
				$elm$svg$Svg$svg,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$viewBox('0 0 10 16'),
						$elm$svg$Svg$Attributes$width('10'),
						$elm$svg$Svg$Attributes$height('16'),
						$elm$svg$Svg$Attributes$fill('currentColor')
					]),
				A2(
					$elm$core$List$concatMap,
					function (y) {
						return A2(
							$elm$core$List$map,
							function (x) {
								return A2($author$project$Main$gripDot, x, y);
							},
							_List_fromArray(
								[2, 8]));
					},
					_List_fromArray(
						[2, 6, 10, 14])))
			]));
};
var $author$project$Main$controlBlock = function (groups) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'display', 'flex'),
				A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
				A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
				A2($elm$html$Html$Attributes$style, 'row-gap', '6px'),
				A2($elm$html$Html$Attributes$style, 'margin-bottom', '8px'),
				A2(
				$elm$html$Html$Attributes$style,
				'max-width',
				$elm$core$String$fromFloat($author$project$Main$totalWidth) + 'px')
			]),
		groups);
};
var $author$project$Main$pickerGroup = F2(
	function (caption, buttons) {
		return A2(
			$elm$html$Html$span,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
					A2($elm$html$Html$Attributes$style, 'row-gap', '6px'),
					A2($elm$html$Html$Attributes$style, 'margin-right', '14px')
				]),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '11px'),
							A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
							A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
							A2($elm$html$Html$Attributes$style, 'text-transform', 'uppercase'),
							A2($elm$html$Html$Attributes$style, 'letter-spacing', '0.06em'),
							A2($elm$html$Html$Attributes$style, 'margin-right', '7px'),
							A2($elm$html$Html$Attributes$style, 'white-space', 'nowrap')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(caption)
						])),
				buttons));
	});
var $author$project$Main$ToggleScalePicker = function (a) {
	return {$: 14, a: a};
};
var $elm$svg$Svg$Attributes$points = _VirtualDom_attribute('points');
var $elm$svg$Svg$polyline = $elm$svg$Svg$trustedNode('polyline');
var $elm$svg$Svg$Attributes$style = _VirtualDom_attribute('style');
var $author$project$Main$chevron = function (open) {
	return A2(
		$elm$svg$Svg$svg,
		_List_fromArray(
			[
				$elm$svg$Svg$Attributes$viewBox('0 0 24 24'),
				$elm$svg$Svg$Attributes$width('20'),
				$elm$svg$Svg$Attributes$height('20'),
				$elm$svg$Svg$Attributes$fill('none'),
				$elm$svg$Svg$Attributes$stroke('currentColor'),
				$elm$svg$Svg$Attributes$strokeWidth('2.5'),
				$elm$svg$Svg$Attributes$strokeLinecap('round'),
				$elm$svg$Svg$Attributes$strokeLinejoin('round'),
				$elm$svg$Svg$Attributes$style(
				'flex: 0 0 auto; color: var(--btn-text); transition: transform 0.15s' + (open ? '; transform: rotate(180deg)' : ''))
			]),
		_List_fromArray(
			[
				A2(
				$elm$svg$Svg$polyline,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$points('6 9 12 15 18 9')
					]),
				_List_Nil)
			]));
};
var $author$project$Main$aside = function (s) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
				A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(s)
			]));
};
var $author$project$Main$scaleNotes = function (board) {
	return A2(
		$elm$core$List$map,
		function (i) {
			return A2($elm$core$Basics$modBy, 12, board.d + i);
		},
		$author$project$Main$scaleIntervals(board.a));
};
var $author$project$Main$letterPitchForIndex = function (li) {
	switch (li) {
		case 0:
			return 0;
		case 1:
			return 2;
		case 2:
			return 4;
		case 3:
			return 5;
		case 4:
			return 7;
		case 5:
			return 9;
		case 6:
			return 11;
		default:
			return 0;
	}
};
var $author$project$Main$accidentalFor = F2(
	function (li, pc) {
		var raw = A2(
			$elm$core$Basics$modBy,
			12,
			pc - $author$project$Main$letterPitchForIndex(li));
		return (raw <= 6) ? raw : (raw - 12);
	});
var $author$project$Main$rootLetterCandidates = function (pc) {
	var _v0 = A2(
		$elm$core$List$filter,
		function (li) {
			return !A2($author$project$Main$accidentalFor, li, pc);
		},
		A2($elm$core$List$range, 0, 6));
	if (!_v0.b) {
		return A2(
			$elm$core$List$filter,
			function (li) {
				return $elm$core$Basics$abs(
					A2($author$project$Main$accidentalFor, li, pc)) === 1;
			},
			A2($elm$core$List$range, 0, 6));
	} else {
		var natural = _v0;
		return natural;
	}
};
var $author$project$Main$customDegree = F2(
	function (base, i) {
		return A2(
			$elm$core$Maybe$withDefault,
			A2(
				$elm$core$Maybe$withDefault,
				1,
				$elm$core$List$head(
					A2(
						$elm$core$List$drop,
						i,
						_List_fromArray(
							[1, 2, 2, 3, 3, 4, 5, 5, 6, 6, 7, 7])))),
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$second,
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (_v1) {
							var j = _v1.a;
							return _Utils_eq(j, i);
						},
						A3(
							$elm$core$List$map2,
							$elm$core$Tuple$pair,
							$author$project$Main$scaleIntervals(base),
							$author$project$Main$scaleDegrees(base))))));
	});
var $author$project$Main$scaleDegrees = function (st) {
	scaleDegrees:
	while (true) {
		switch (st.$) {
			case 0:
				return _List_fromArray(
					[1, 2, 3, 5, 6]);
			case 1:
				return _List_fromArray(
					[1, 3, 4, 5, 7]);
			case 2:
				return _List_fromArray(
					[1, 2, 3, 3, 5, 6]);
			case 3:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 8:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 4:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 7:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 5:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 6:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 9:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 10:
				return _List_fromArray(
					[1, 3, 4, 5, 5, 7]);
			case 11:
				return _List_fromArray(
					[1, 2, 3, 5, 7]);
			case 12:
				return _List_fromArray(
					[1, 3, 4, 5, 6]);
			case 13:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 14:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 15:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 16:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 17:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 18:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 19:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 20:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 21:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 22:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 23:
				return _List_fromArray(
					[1, 2, 2, 3, 5, 5, 7]);
			case 24:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7, 7]);
			case 25:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 6, 7]);
			case 26:
				return _List_fromArray(
					[1, 2, 3, 3, 4, 5, 6, 7]);
			case 27:
				return _List_fromArray(
					[1, 2, 2, 3, 4, 5, 6, 7]);
			case 28:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 6, 7]);
			case 29:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 7]);
			case 30:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 31:
				return _List_fromArray(
					[1, 2, 3, 4, 5, 6, 7]);
			case 32:
				return _List_fromArray(
					[1, 2, 3, 5, 6]);
			case 33:
				return _List_fromArray(
					[1, 2, 4, 5, 7]);
			case 34:
				return _List_fromArray(
					[1, 2, 2, 3, 3, 4, 5, 5, 6, 6, 7, 7]);
			case 35:
				return _List_fromArray(
					[1, 2, 2, 3, 3, 4, 5, 5, 6, 6, 7, 7]);
			case 36:
				return _List_Nil;
			case 37:
				return _List_fromArray(
					[1, 3, 5]);
			case 38:
				return _List_fromArray(
					[1, 3, 5]);
			case 39:
				return _List_fromArray(
					[1, 3, 5]);
			case 40:
				return _List_fromArray(
					[1, 3, 5]);
			case 41:
				return _List_fromArray(
					[1, 2, 5]);
			case 42:
				return _List_fromArray(
					[1, 4, 5]);
			case 43:
				return _List_fromArray(
					[1, 3, 5]);
			case 44:
				return _List_fromArray(
					[1, 3, 5]);
			case 45:
				return _List_fromArray(
					[1, 3, 5, 7]);
			case 46:
				return _List_fromArray(
					[1, 3, 5, 7]);
			case 47:
				return _List_fromArray(
					[1, 3, 5, 7]);
			case 48:
				return _List_fromArray(
					[1, 5]);
			case 49:
				return _List_fromArray(
					[1, 5]);
			case 50:
				return _List_fromArray(
					[1, 5]);
			case 51:
				return _List_fromArray(
					[1, 5]);
			case 52:
				return _List_fromArray(
					[1, 2, 5]);
			case 53:
				return _List_fromArray(
					[1, 5]);
			case 54:
				return _List_fromArray(
					[1, 6]);
			case 55:
				return _List_fromArray(
					[1]);
			case 56:
				return _List_fromArray(
					[1, 3, 5, 7]);
			case 57:
				return _List_fromArray(
					[1, 3, 5, 7]);
			case 58:
				return _List_fromArray(
					[1, 3, 5, 7]);
			case 59:
				return _List_fromArray(
					[1, 3, 5, 7]);
			case 60:
				return _List_fromArray(
					[1, 3, 5, 7]);
			case 61:
				var base = st.a;
				var $temp$st = base;
				st = $temp$st;
				continue scaleDegrees;
			case 62:
				var base = st.a;
				var $temp$st = base;
				st = $temp$st;
				continue scaleDegrees;
			default:
				var base = st.a;
				var intervals = st.b;
				return A2(
					$elm$core$List$map,
					$author$project$Main$customDegree(base),
					intervals);
		}
	}
};
var $author$project$Main$spellingCost = F3(
	function (root, rootLi, scale) {
		return $elm$core$List$sum(
			A3(
				$elm$core$List$map2,
				F2(
					function (i, d) {
						var acc = A2(
							$author$project$Main$accidentalFor,
							A2($elm$core$Basics$modBy, 7, rootLi + (d - 1)),
							A2($elm$core$Basics$modBy, 12, root + i));
						return acc * acc;
					}),
				$author$project$Main$scaleIntervals(scale),
				$author$project$Main$scaleDegrees(scale)));
	});
var $author$project$Main$bestRootLetterIndex = F2(
	function (root, scale) {
		return A2(
			$elm$core$Maybe$withDefault,
			A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$head(
					$author$project$Main$rootLetterCandidates(
						A2($elm$core$Basics$modBy, 12, root)))),
			$elm$core$List$head(
				A2(
					$elm$core$List$sortBy,
					function (li) {
						return _Utils_Tuple2(
							A3($author$project$Main$spellingCost, root, li, scale),
							-A2(
								$author$project$Main$accidentalFor,
								li,
								A2($elm$core$Basics$modBy, 12, root)));
					},
					$author$project$Main$rootLetterCandidates(
						A2($elm$core$Basics$modBy, 12, root)))));
	});
var $elm$core$Bitwise$shiftRightBy = _Bitwise_shiftRightBy;
var $elm$core$String$repeatHelp = F3(
	function (n, chunk, result) {
		return (n <= 0) ? result : A3(
			$elm$core$String$repeatHelp,
			n >> 1,
			_Utils_ap(chunk, chunk),
			(!(n & 1)) ? result : _Utils_ap(result, chunk));
	});
var $elm$core$String$repeat = F2(
	function (n, chunk) {
		return A3($elm$core$String$repeatHelp, n, chunk, '');
	});
var $author$project$Main$accidentalGlyph = function (a) {
	return (!a) ? '' : ((a === 1) ? '\u266F' : ((a === 2) ? 'x' : (_Utils_eq(a, -1) ? '\u266D' : (_Utils_eq(a, -2) ? '\u266D\u266D' : ((a > 0) ? A2($elm$core$String$repeat, a, '\u266F') : A2($elm$core$String$repeat, -a, '\u266D'))))));
};
var $author$project$Main$letterCharForIndex = function (li) {
	switch (li) {
		case 0:
			return 'C';
		case 1:
			return 'D';
		case 2:
			return 'E';
		case 3:
			return 'F';
		case 4:
			return 'G';
		case 5:
			return 'A';
		case 6:
			return 'B';
		default:
			return '';
	}
};
var $author$project$Main$spellDegree = F3(
	function (rootLi, degree, pc) {
		var li = A2($elm$core$Basics$modBy, 7, rootLi + (degree - 1));
		return _Utils_ap(
			$author$project$Main$letterCharForIndex(li),
			$author$project$Main$accidentalGlyph(
				A2($author$project$Main$accidentalFor, li, pc)));
	});
var $author$project$Main$spell = F2(
	function (root, scale) {
		var rootLi = A2($author$project$Main$bestRootLetterIndex, root, scale);
		return A3(
			$elm$core$List$map2,
			F2(
				function (i, d) {
					return A3(
						$author$project$Main$spellDegree,
						rootLi,
						d,
						A2($elm$core$Basics$modBy, 12, root + i));
				}),
			$author$project$Main$scaleIntervals(scale),
			$author$project$Main$scaleDegrees(scale));
	});
var $author$project$Main$spelledNotes = function (board) {
	return A2($author$project$Main$spell, board.d, board.a);
};
var $author$project$Main$spelledName = F2(
	function (board, n) {
		if ($author$project$Main$isChromatic(board.a)) {
			return $author$project$Main$noteName(n);
		} else {
			var pc = A2($elm$core$Basics$modBy, 12, n);
			return A2(
				$elm$core$Maybe$withDefault,
				$author$project$Main$noteName(n),
				A2(
					$elm$core$Maybe$map,
					$elm$core$Tuple$second,
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (_v0) {
								var p = _v0.a;
								return _Utils_eq(p, pc);
							},
							A3(
								$elm$core$List$map2,
								$elm$core$Tuple$pair,
								$author$project$Main$scaleNotes(board),
								$author$project$Main$spelledNotes(board))))));
		}
	});
var $author$project$Main$degreeChordName = F2(
	function (board, dc) {
		return _Utils_ap(
			A2($author$project$Main$spelledName, board, dc.d),
			function () {
				var _v0 = dc.a8;
				switch (_v0.$) {
					case 44:
						return 'm';
					case 39:
						return '°';
					case 40:
						return '+';
					default:
						return '';
				}
			}());
	});
var $author$project$Main$noteChipWith = F3(
	function (strong, note, degree) {
		var color = strong ? 'var(--text)' : 'var(--text-2)';
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
					A2($elm$html$Html$Attributes$style, 'flex-direction', 'column'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'line-height', '1.15'),
					A2($elm$html$Html$Attributes$style, 'min-width', '16px')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
							A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
							A2($elm$html$Html$Attributes$style, 'color', color)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(note)
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '10px'),
							A2($elm$html$Html$Attributes$style, 'color', color),
							A2($elm$html$Html$Attributes$style, 'opacity', '0.75')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(degree)
						]))
				]));
	});
var $author$project$Main$romanNumeral = F2(
	function (scale, degree) {
		var numeral = A2(
			$elm$core$Maybe$withDefault,
			'?',
			$elm$core$List$head(
				A2(
					$elm$core$List$drop,
					degree,
					_List_fromArray(
						['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']))));
		var intervals = $author$project$Main$dedupeInts(
			$author$project$Main$scaleIntervals(scale));
		var off = A2(
			$elm$core$Basics$modBy,
			12,
			(A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$head(
					A2($elm$core$List$drop, degree, intervals))) - A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$head(
					A2(
						$elm$core$List$drop,
						degree,
						_List_fromArray(
							[0, 2, 4, 5, 7, 9, 11]))))) + 6) - 6;
		var accidental = ($elm$core$Basics$abs(off) > 2) ? '' : A2(
			$elm$core$Maybe$withDefault,
			'',
			$elm$core$List$head(
				A2(
					$elm$core$List$drop,
					off + 2,
					_List_fromArray(
						['𝄫', '♭', '', '♯', '𝄪']))));
		var _v0 = A2(
			$elm$core$Maybe$map,
			function ($) {
				return $.a8;
			},
			A3($author$project$Main$degreeChord, scale, 0, degree));
		_v0$3:
		while (true) {
			if (!_v0.$) {
				switch (_v0.a.$) {
					case 44:
						var _v1 = _v0.a;
						return _Utils_ap(
							accidental,
							$elm$core$String$toLower(numeral));
					case 39:
						var _v2 = _v0.a;
						return accidental + ($elm$core$String$toLower(numeral) + '°');
					case 40:
						var _v3 = _v0.a;
						return accidental + (numeral + '+');
					default:
						break _v0$3;
				}
			} else {
				break _v0$3;
			}
		}
		return _Utils_ap(accidental, numeral);
	});
var $author$project$Main$degreeChordChips = F2(
	function (board, dc) {
		var tone = F2(
			function (interval, label) {
				return A3(
					$author$project$Main$noteChipWith,
					true,
					A2($author$project$Main$spelledName, board, dc.d + interval),
					label);
			});
		var thirdLabel = (dc.ap === 3) ? '♭3' : '3';
		var fifthLabel = function () {
			var _v0 = dc.am;
			switch (_v0) {
				case 6:
					return '♭5';
				case 8:
					return '♯5';
				default:
					return '5';
			}
		}();
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'display', 'flex'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'gap', '0 10px'),
					A2($elm$html$Html$Attributes$style, 'padding-left', '12px'),
					A2($elm$html$Html$Attributes$style, 'border-left', '1px solid var(--btn-bd)')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
							A2($elm$html$Html$Attributes$style, 'align-items', 'baseline'),
							A2($elm$html$Html$Attributes$style, 'gap', '6px'),
							A2($elm$html$Html$Attributes$style, 'line-height', '1.2'),
							A2($elm$html$Html$Attributes$style, 'margin-right', '2px')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
									A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									A2($author$project$Main$romanNumeral, board.a, dc.O))
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'font-size', '18px'),
									A2($elm$html$Html$Attributes$style, 'font-weight', '600')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									A2($author$project$Main$degreeChordName, board, dc))
								]))
						])),
					A2(tone, 0, 'R'),
					A2(tone, dc.ap, thirdLabel),
					A2(tone, dc.am, fifthLabel)
				]));
	});
var $author$project$Main$customLabel = F2(
	function (base, i) {
		return A2(
			$elm$core$Maybe$withDefault,
			A2(
				$elm$core$Maybe$withDefault,
				'',
				$elm$core$List$head(
					A2(
						$elm$core$List$drop,
						i,
						_List_fromArray(
							['R', '♭2', '2', '♭3', '3', '4', '♭5', '5', '♭6', '6', '♭7', '7'])))),
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$second,
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (_v1) {
							var j = _v1.a;
							var lbl = _v1.b;
							return _Utils_eq(j, i) && (lbl !== '');
						},
						A3(
							$elm$core$List$map2,
							$elm$core$Tuple$pair,
							$author$project$Main$scaleIntervals(base),
							$author$project$Main$intervalLabels(base))))));
	});
var $author$project$Main$intervalLabels = function (st) {
	intervalLabels:
	while (true) {
		switch (st.$) {
			case 0:
				return _List_fromArray(
					['R', '2', '3', '5', '6']);
			case 1:
				return _List_fromArray(
					['R', '♭3', '4', '5', '♭7']);
			case 2:
				return _List_fromArray(
					['R', '2', '♭3', '3', '5', '6']);
			case 3:
				return _List_fromArray(
					['R', '2', '3', '4', '5', '6', '7']);
			case 8:
				return _List_fromArray(
					['R', '2', '♭3', '4', '5', '♭6', '♭7']);
			case 4:
				return _List_fromArray(
					['R', '2', '♭3', '4', '5', '6', '♭7']);
			case 7:
				return _List_fromArray(
					['R', '2', '3', '4', '5', '6', '♭7']);
			case 5:
				return _List_fromArray(
					['R', '♭2', '♭3', '4', '5', '♭6', '♭7']);
			case 6:
				return _List_fromArray(
					['R', '2', '3', '♯4', '5', '6', '7']);
			case 9:
				return _List_fromArray(
					['R', '♭2', '♭3', '4', '♭5', '♭6', '♭7']);
			case 10:
				return _List_fromArray(
					['R', '♭3', '4', '♭5', '5', '♭7']);
			case 11:
				return _List_fromArray(
					['R', '2', '3', '5', '♭7']);
			case 12:
				return _List_fromArray(
					['R', '♭3', '4', '5', '6']);
			case 13:
				return _List_fromArray(
					['R', '2', '3', '4', '5', '♭6', '7']);
			case 14:
				return _List_fromArray(
					['R', '2', '♭3', '4', '5', '♭6', '7']);
			case 15:
				return _List_fromArray(
					['R', '2', '♭3', '♯4', '5', '6', '♭7']);
			case 16:
				return _List_fromArray(
					['R', '♭2', '3', '4', '5', '♭6', '♭7']);
			case 17:
				return _List_fromArray(
					['R', '2', '3', '4', '5', '♭6', '♭7']);
			case 18:
				return _List_fromArray(
					['R', '2', '♭3', '4', '5', '6', '7']);
			case 19:
				return _List_fromArray(
					['R', '♭2', '♭3', '4', '5', '6', '♭7']);
			case 20:
				return _List_fromArray(
					['R', '2', '3', '♯4', '♯5', '6', '7']);
			case 21:
				return _List_fromArray(
					['R', '2', '3', '♯4', '5', '6', '♭7']);
			case 22:
				return _List_fromArray(
					['R', '2', '♭3', '4', '♭5', '♭6', '♭7']);
			case 23:
				return _List_fromArray(
					['R', '♭2', '♯2', '3', '♭5', '♯5', '♭7']);
			case 24:
				return _List_fromArray(
					['R', '2', '3', '4', '5', '6', '♭7', '7']);
			case 25:
				return _List_fromArray(
					['R', '2', '3', '4', '5', '♭6', '6', '7']);
			case 26:
				return _List_fromArray(
					['R', '2', '♭3', '3', '4', '5', '6', '♭7']);
			case 27:
				return _List_fromArray(
					['R', '♭2', '♯2', '3', '♯4', '5', '6', '♭7']);
			case 28:
				return _List_fromArray(
					['R', '2', '♭3', '4', '♭5', '♭6', '6', '7']);
			case 29:
				return _List_fromArray(
					['R', '2', '3', '♯4', '♯5', '♭7']);
			case 30:
				return _List_fromArray(
					['R', '♭2', '3', '4', '5', '♭6', '7']);
			case 31:
				return _List_fromArray(
					['R', '2', '♭3', '♯4', '5', '♭6', '7']);
			case 32:
				return _List_fromArray(
					['R', '2', '♭3', '5', '♭6']);
			case 33:
				return _List_fromArray(
					['R', '♭2', '4', '5', '♭7']);
			case 34:
				return A2($elm$core$List$repeat, 12, '');
			case 35:
				return A2($elm$core$List$repeat, 12, '');
			case 36:
				return _List_Nil;
			case 37:
				return _List_fromArray(
					['R', '3', '5']);
			case 38:
				return _List_fromArray(
					['R', '♭3', '5']);
			case 39:
				return _List_fromArray(
					['R', '♭3', '♭5']);
			case 40:
				return _List_fromArray(
					['R', '3', '♯5']);
			case 41:
				return _List_fromArray(
					['R', '2', '5']);
			case 42:
				return _List_fromArray(
					['R', '4', '5']);
			case 43:
				return _List_fromArray(
					['R', '3', '5']);
			case 44:
				return _List_fromArray(
					['R', '♭3', '5']);
			case 45:
				return _List_fromArray(
					['R', '3', '5', '♭7']);
			case 46:
				return _List_fromArray(
					['R', '3', '5', '7']);
			case 47:
				return _List_fromArray(
					['R', '♭3', '5', '♭7']);
			case 48:
				return _List_fromArray(
					['R', '5']);
			case 49:
				return _List_fromArray(
					['R', '5']);
			case 50:
				return _List_fromArray(
					['R', '♭5']);
			case 51:
				return _List_fromArray(
					['R', '5']);
			case 52:
				return _List_fromArray(
					['R', '9', '5']);
			case 53:
				return _List_fromArray(
					['R', '5']);
			case 54:
				return _List_fromArray(
					['R', '6']);
			case 55:
				return _List_fromArray(
					['R']);
			case 56:
				return _List_fromArray(
					['R', '3', '5', '7']);
			case 57:
				return _List_fromArray(
					['R', '3', '5', '♭7']);
			case 58:
				return _List_fromArray(
					['R', '♭3', '5', '♭7']);
			case 59:
				return _List_fromArray(
					['R', '♭3', '♭5', '♭7']);
			case 60:
				return _List_fromArray(
					['R', '♭3', '♭5', '♭♭7']);
			case 61:
				var base = st.a;
				var $temp$st = base;
				st = $temp$st;
				continue intervalLabels;
			case 62:
				var base = st.a;
				var $temp$st = base;
				st = $temp$st;
				continue intervalLabels;
			default:
				var base = st.a;
				var intervals = st.b;
				return A2(
					$elm$core$List$map,
					$author$project$Main$customLabel(base),
					intervals);
		}
	}
};
var $elm$core$List$map3 = _List_map3;
var $author$project$Main$rootSpelling = F2(
	function (scale, root) {
		return $author$project$Main$isChromatic(scale) ? $author$project$Main$noteName(root) : A3(
			$author$project$Main$spellDegree,
			A2($author$project$Main$bestRootLetterIndex, root, scale),
			1,
			A2($elm$core$Basics$modBy, 12, root));
	});
var $author$project$Main$scaleTitle = function (scale) {
	scaleTitle:
	while (true) {
		switch (scale.$) {
			case 0:
				return 'Major Pentatonic';
			case 1:
				return 'Minor Pentatonic';
			case 2:
				return 'Major Blues';
			case 3:
				return 'Major (Ionian)';
			case 8:
				return 'Minor (Aeolian)';
			case 4:
				return 'Dorian';
			case 7:
				return 'Mixolydian';
			case 5:
				return 'Phrygian';
			case 6:
				return 'Lydian';
			case 9:
				return 'Locrian';
			case 10:
				return 'Blues';
			case 11:
				return 'Dominant Pentatonic';
			case 12:
				return 'Minor 6 Pentatonic';
			case 13:
				return 'Harmonic Major';
			case 14:
				return 'Harmonic Minor';
			case 15:
				return 'Ukrainian Dorian';
			case 16:
				return 'Phrygian Dominant';
			case 17:
				return 'Melodic Major';
			case 18:
				return 'Melodic Minor';
			case 19:
				return 'Dorian ♭2';
			case 20:
				return 'Lydian Augmented';
			case 21:
				return 'Lydian Dominant';
			case 22:
				return 'Locrian ♮2';
			case 23:
				return 'Altered';
			case 24:
				return 'Bebop Dominant';
			case 25:
				return 'Bebop Major';
			case 26:
				return 'Bebop Minor';
			case 27:
				return 'Half-Whole Diminished';
			case 28:
				return 'Whole-Half Diminished';
			case 29:
				return 'Whole Tone';
			case 30:
				return 'Double Harmonic Major';
			case 31:
				return 'Hungarian Minor';
			case 32:
				return 'Hirajoshi';
			case 33:
				return 'In Sen';
			case 34:
				return '— All Notes (major)';
			case 35:
				return '— All Notes (minor)';
			case 36:
				return 'Blank neck';
			case 37:
				return 'Major Triad';
			case 38:
				return 'Minor Triad';
			case 39:
				return 'Diminished Triad';
			case 40:
				return 'Augmented Triad';
			case 41:
				return 'Sus2 Triad';
			case 42:
				return 'Sus4 Triad';
			case 43:
				return 'Major Chord';
			case 44:
				return 'Minor Chord';
			case 45:
				return 'Dominant 7th Chord';
			case 46:
				return 'Major 7th Chord';
			case 47:
				return 'Minor 7th Chord';
			case 48:
				return 'Power Chord';
			case 49:
				return 'Inverted Power Chord';
			case 50:
				return '♭5 Power Chord';
			case 51:
				return '4-String Power Chord';
			case 52:
				return '5add9 Power Chord';
			case 53:
				return 'Fourths';
			case 54:
				return 'Sixths';
			case 55:
				return 'Octaves';
			case 56:
				return 'Major 7th Arpeggio';
			case 57:
				return 'Dominant 7th Arpeggio';
			case 58:
				return 'Minor 7th Arpeggio';
			case 59:
				return 'Half-Diminished Arpeggio';
			case 60:
				return 'Diminished 7th Arpeggio';
			case 61:
				var base = scale.a;
				return 'Diagonal ' + $author$project$Main$scaleTitle(base);
			case 62:
				var base = scale.a;
				var $temp$scale = base;
				scale = $temp$scale;
				continue scaleTitle;
			default:
				var base = scale.a;
				var intervals = scale.b;
				var baseIntervals = $author$project$Main$scaleIntervals(base);
				var removed = A2(
					$elm$core$List$filter,
					function (i) {
						return !A2($elm$core$List$member, i, intervals);
					},
					baseIntervals);
				var added = A2(
					$elm$core$List$filter,
					function (i) {
						return !A2($elm$core$List$member, i, baseIntervals);
					},
					intervals);
				var changes = _Utils_ap(
					A2(
						$elm$core$List$map,
						function (i) {
							return '+' + A2($author$project$Main$customLabel, base, i);
						},
						added),
					A2(
						$elm$core$List$map,
						function (i) {
							return '\u2212' + A2($author$project$Main$customLabel, base, i);
						},
						removed));
				return (_Utils_eq(base, $author$project$Main$Blank) || ($author$project$Main$isChromatic(base) || ($elm$core$List$length(changes) > 3))) ? 'Custom scale' : ($author$project$Main$scaleTitle(base) + (' ' + A2($elm$core$String$join, ' ', changes)));
		}
	}
};
var $author$project$Main$stringSetLabel = function (set) {
	if (!set.$) {
		return 'all string sets';
	} else {
		var t = set.a;
		return 'strings ' + $author$project$Main$stringSetSlug(
			$author$project$Main$StringTrio(t));
	}
};
var $author$project$Main$scaleTitleParts = function (board) {
	var scaleName = _Utils_ap(
		_Utils_eq(board.a, $author$project$Main$Blank) ? '' : (A2($author$project$Main$rootSpelling, board.a, board.d) + ' '),
		$author$project$Main$scaleTitle(board.a));
	var detail = _Utils_eq(board.a, $author$project$Main$Blank) ? _List_Nil : ($author$project$Main$isChromatic(board.a) ? _List_fromArray(
		[
			$author$project$Main$aside(
			'Every note on the neck · ' + (($author$project$Main$hueless(board) ? '' : 'hue = note · ') + ((_Utils_eq(board.a, $author$project$Main$ChromaticMajor) ? '3 · 5 · 7' : '♭3 · 5 · ♭7') + (' from ' + $author$project$Main$noteName(board.d)))))
		]) : _Utils_ap(
		A4(
			$elm$core$List$map3,
			F3(
				function (pc, note, degree) {
					return A3(
						$author$project$Main$noteChipWith,
						function () {
							var _v0 = board.af;
							if (!_v0.$) {
								var dc = _v0.a;
								return A2(
									$elm$core$List$member,
									pc,
									A2(
										$elm$core$List$map,
										function (t) {
											return A2($elm$core$Basics$modBy, 12, dc.d + t);
										},
										_List_fromArray(
											[0, dc.ap, dc.am])));
							} else {
								return false;
							}
						}(),
						note,
						degree);
				}),
			$author$project$Main$scaleNotes(board),
			$author$project$Main$spelledNotes(board),
			$author$project$Main$intervalLabels(board.a)),
		_Utils_ap(
			$author$project$Main$isTriad(board.a) ? _List_fromArray(
				[
					$author$project$Main$aside(
					$author$project$Main$stringSetLabel(board.z))
				]) : _List_Nil,
			function () {
				var _v1 = board.af;
				if (!_v1.$) {
					var dc = _v1.a;
					return _List_fromArray(
						[
							A2($author$project$Main$degreeChordChips, board, dc)
						]);
				} else {
					return _List_Nil;
				}
			}())));
	return _List_fromArray(
		[
			A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'font-size', '22px'),
					A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
					A2($elm$html$Html$Attributes$style, 'line-height', '1.2')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(scaleName)
				])),
			A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'display', 'flex'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
					A2($elm$html$Html$Attributes$style, 'gap', '0 10px')
				]),
			detail)
		]);
};
var $author$project$Main$scaleHeadingButton = F3(
	function (slot, open, board) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick(
					$author$project$Main$ToggleScalePicker(slot)),
					$elm$html$Html$Attributes$class('no-print heading-button'),
					A2(
					$elm$html$Html$Attributes$attribute,
					'aria-expanded',
					open ? 'true' : 'false'),
					$elm$html$Html$Attributes$title('Change root and scale'),
					A2($elm$html$Html$Attributes$style, 'display', 'flex'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'gap', '2px 20px'),
					A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
					A2($elm$html$Html$Attributes$style, 'margin', '0 0 8px'),
					A2($elm$html$Html$Attributes$style, 'padding', '4px 10px'),
					A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--btn-bd)'),
					A2($elm$html$Html$Attributes$style, 'border-radius', '8px'),
					A2(
					$elm$html$Html$Attributes$style,
					'box-shadow',
					open ? 'inset 0 0 0 1px var(--btn-on-bg)' : 'none'),
					A2($elm$html$Html$Attributes$style, 'background', 'var(--btn-bg)'),
					A2($elm$html$Html$Attributes$style, 'color', 'inherit'),
					A2($elm$html$Html$Attributes$style, 'font-family', 'inherit'),
					A2($elm$html$Html$Attributes$style, 'text-align', 'left'),
					A2($elm$html$Html$Attributes$style, 'cursor', 'pointer')
				]),
			_Utils_ap(
				$author$project$Main$scaleTitleParts(board),
				_List_fromArray(
					[
						$author$project$Main$chevron(open)
					])));
	});
var $author$project$Main$SetDegree = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Main$degreeChordLabel = F2(
	function (board, degree) {
		return A2(
			$elm$core$Maybe$map,
			$author$project$Main$degreeChordName(board),
			A3($author$project$Main$degreeChord, board.a, board.d, degree));
	});
var $author$project$Main$degreeButton = F3(
	function (slot, board, degree) {
		var active = _Utils_eq(
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.O;
				},
				board.af),
			degree);
		var target = active ? $elm$core$Maybe$Nothing : degree;
		if (degree.$ === 1) {
			return A2(
				$elm$html$Html$button,
				_Utils_ap(
					_List_fromArray(
						[
							$elm$html$Html$Events$onClick(
							A2($author$project$Main$SetDegree, slot, $elm$core$Maybe$Nothing)),
							A2($elm$html$Html$Attributes$style, 'min-width', '56px'),
							A2($elm$html$Html$Attributes$style, 'align-self', 'stretch')
						]),
					$author$project$Main$buttonBaseStyle(active)),
				_List_fromArray(
					[
						$elm$html$Html$text('None')
					]));
		} else {
			var d = degree.a;
			var name = A2($author$project$Main$degreeChordLabel, board, d);
			return A2(
				$elm$html$Html$button,
				_Utils_ap(
					_List_fromArray(
						[
							$elm$html$Html$Events$onClick(
							A2($author$project$Main$SetDegree, slot, target)),
							A2($elm$html$Html$Attributes$style, 'min-width', '48px'),
							A2($elm$html$Html$Attributes$style, 'padding', '3px 8px'),
							A2($elm$html$Html$Attributes$style, 'line-height', '1.15'),
							$elm$html$Html$Attributes$disabled(
							_Utils_eq(name, $elm$core$Maybe$Nothing)),
							$elm$html$Html$Attributes$title(
							function () {
								if (!name.$) {
									var n = name.a;
									return 'Show the ' + (n + ' chord\u0027s CAGED shapes over the scale');
								} else {
									return 'This degree\u0027s thirds do not stack into a triad';
								}
							}())
						]),
					_Utils_ap(
						$author$project$Main$buttonBaseStyle(active),
						_Utils_eq(name, $elm$core$Maybe$Nothing) ? _List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'opacity', '0.45'),
								A2($elm$html$Html$Attributes$style, 'cursor', 'default')
							]) : _List_Nil)),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'font-size', '15px')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								A2($author$project$Main$romanNumeral, board.a, d))
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'font-size', '11px'),
								A2($elm$html$Html$Attributes$style, 'opacity', '0.8')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								A2($elm$core$Maybe$withDefault, '—', name))
							]))
					]));
		}
	});
var $author$project$Main$scaleGroup = F2(
	function (caption, buttons) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'background', 'var(--group-bg)'),
					A2($elm$html$Html$Attributes$style, 'border-radius', '8px'),
					A2($elm$html$Html$Attributes$style, 'padding', '6px 6px 6px 8px')
				]),
			_List_fromArray(
				[
					$elm$core$String$isEmpty(caption) ? $elm$html$Html$text('') : A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '11px'),
							A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
							A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
							A2($elm$html$Html$Attributes$style, 'text-transform', 'uppercase'),
							A2($elm$html$Html$Attributes$style, 'letter-spacing', '0.06em'),
							A2($elm$html$Html$Attributes$style, 'margin', '0 0 5px 1px')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(caption)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'display', 'flex'),
							A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
							A2($elm$html$Html$Attributes$style, 'row-gap', '4px')
						]),
					buttons)
				]));
	});
var $author$project$Main$inKeyGroup = function (model) {
	var slot = A2($author$project$Main$clampIndex, model.e, model.j);
	var board = $author$project$Main$activeBoard(model);
	return $author$project$Main$hasDegreeChords(board.a) ? A2(
		$author$project$Main$scaleGroup,
		'In ' + (A2($author$project$Main$rootSpelling, board.a, board.d) + (' ' + $author$project$Main$scaleTitle(board.a))),
		A2(
			$elm$core$List$cons,
			A3($author$project$Main$degreeButton, slot, board, $elm$core$Maybe$Nothing),
			A2(
				$elm$core$List$map,
				A2(
					$elm$core$Basics$composeL,
					A2($author$project$Main$degreeButton, slot, board),
					$elm$core$Maybe$Just),
				A2($elm$core$List$range, 0, 6)))) : A2(
		$author$project$Main$scaleGroup,
		'In key',
		_List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
						A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
						A2($elm$html$Html$Attributes$style, 'padding', '6px 4px')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Pick a seven-note scale, such as Major, to see the chords in its key.')
					]))
			]));
};
var $author$project$Main$pickerCards = function (groups) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'display', 'flex'),
				A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
				A2($elm$html$Html$Attributes$style, 'gap', '8px')
			]),
		groups);
};
var $author$project$Main$SetPickerTab = function (a) {
	return {$: 15, a: a};
};
var $author$project$Main$pickerTabs = function (model) {
	var current = $author$project$Main$tabOf(
		$author$project$Main$activeNeck(model).a);
	var tab = F2(
		function (t, lbl) {
			var on = _Utils_eq(model.H, t);
			return A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Events$onClick(
						$author$project$Main$SetPickerTab(t)),
						A2($elm$html$Html$Attributes$style, 'background', 'none'),
						A2($elm$html$Html$Attributes$style, 'border', 'none'),
						A2(
						$elm$html$Html$Attributes$style,
						'border-bottom',
						on ? '2px solid var(--text-strong)' : '2px solid transparent'),
						A2($elm$html$Html$Attributes$style, 'margin', '0 14px -1px 0'),
						A2($elm$html$Html$Attributes$style, 'padding', '4px 2px 7px'),
						A2($elm$html$Html$Attributes$style, 'cursor', 'pointer'),
						A2($elm$html$Html$Attributes$style, 'font-family', 'inherit'),
						A2($elm$html$Html$Attributes$style, 'font-size', '14px'),
						A2(
						$elm$html$Html$Attributes$style,
						'font-weight',
						on ? '600' : '500'),
						A2(
						$elm$html$Html$Attributes$style,
						'color',
						on ? 'var(--text-strong)' : 'var(--text-2)'),
						A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
						A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
						A2($elm$html$Html$Attributes$style, 'gap', '6px')
					]),
				A2(
					$elm$core$List$cons,
					$elm$html$Html$text(lbl),
					(_Utils_eq(current, t) && (!on)) ? _List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'width', '6px'),
									A2($elm$html$Html$Attributes$style, 'height', '6px'),
									A2($elm$html$Html$Attributes$style, 'border-radius', '50%'),
									A2($elm$html$Html$Attributes$style, 'background', 'var(--text-2)'),
									$elm$html$Html$Attributes$title('The current scale is on this tab')
								]),
							_List_Nil)
						]) : _List_Nil));
		});
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'display', 'flex'),
				A2($elm$html$Html$Attributes$style, 'border-bottom', '1px solid var(--surface-bd)'),
				A2($elm$html$Html$Attributes$style, 'margin-bottom', '10px')
			]),
		_List_fromArray(
			[
				A2(tab, 0, 'Scales'),
				A2(tab, 1, 'Chords'),
				A2(tab, 2, 'Chord tones'),
				A2(tab, 3, 'All notes')
			]));
};
var $author$project$Main$SetRoot = function (a) {
	return {$: 0, a: a};
};
var $author$project$Main$rootButton = F2(
	function (model, n) {
		var neck = $author$project$Main$activeNeck(model);
		return A2(
			$elm$html$Html$button,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Events$onClick(
						$author$project$Main$SetRoot(n)),
						A2($elm$html$Html$Attributes$style, 'min-width', '44px')
					]),
				$author$project$Main$buttonBaseStyle(
					_Utils_eq(neck.d, n))),
			_List_fromArray(
				[
					$elm$html$Html$text(
					A2($author$project$Main$rootSpelling, neck.a, n))
				]));
	});
var $author$project$Main$SetScale = function (a) {
	return {$: 1, a: a};
};
var $author$project$Main$scaleButton = F3(
	function (model, st, lbl) {
		var current = $author$project$Main$activeNeck(model).a;
		var target = function () {
			switch (current.$) {
				case 61:
					return A2(
						$elm$core$Maybe$withDefault,
						st,
						$author$project$Main$diagonalOf(st));
				case 62:
					return A2(
						$elm$core$Maybe$withDefault,
						st,
						$author$project$Main$plainOf(st));
				default:
					return st;
			}
		}();
		return A2(
			$elm$html$Html$button,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Events$onClick(
						$author$project$Main$SetScale(target)),
						A2($elm$html$Html$Attributes$style, 'min-width', '80px')
					]),
				$author$project$Main$buttonBaseStyle(
					_Utils_eq(
						$author$project$Main$boxedOf(current),
						st))),
			_List_fromArray(
				[
					$elm$html$Html$text(lbl)
				]));
	});
var $author$project$Main$shapeGroup = function (model) {
	var shapeButton = F4(
		function (lbl, target, on, why) {
			if (!target.$) {
				var t = target.a;
				return A2(
					$elm$html$Html$button,
					_Utils_ap(
						_List_fromArray(
							[
								$elm$html$Html$Events$onClick(
								$author$project$Main$SetScale(t)),
								A2($elm$html$Html$Attributes$style, 'min-width', '80px')
							]),
						$author$project$Main$buttonBaseStyle(on)),
					_List_fromArray(
						[
							$elm$html$Html$text(lbl)
						]));
			} else {
				return A2(
					$elm$html$Html$button,
					_Utils_ap(
						_List_fromArray(
							[
								$elm$html$Html$Attributes$disabled(true),
								$elm$html$Html$Attributes$title(why),
								A2($elm$html$Html$Attributes$style, 'min-width', '80px')
							]),
						_Utils_ap(
							$author$project$Main$buttonBaseStyle(false),
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'opacity', '0.4'),
									A2($elm$html$Html$Attributes$style, 'cursor', 'default')
								]))),
					_List_fromArray(
						[
							$elm$html$Html$text(lbl)
						]));
			}
		});
	var scale = $author$project$Main$activeNeck(model).a;
	var boxed = $author$project$Main$boxedOf(scale);
	return A2(
		$author$project$Main$scaleGroup,
		'Shape',
		_List_fromArray(
			[
				A4(
				shapeButton,
				'Boxes',
				$author$project$Main$isArpeggio(boxed) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(boxed),
				_Utils_eq(boxed, scale) && (!$author$project$Main$isDiagonal(scale)),
				'Arpeggios are learned as diagonal sweep shapes, not positions'),
				A4(
				shapeButton,
				'Diagonal',
				$author$project$Main$diagonalOf(boxed),
				$author$project$Main$isDiagonal(scale),
				'Diagonal shapes exist for the five- and seven-note scales, the blues and the arpeggios'),
				A4(
				shapeButton,
				'None',
				$author$project$Main$plainOf(boxed),
				$author$project$Main$isPlain(scale),
				'The triads and the all-notes maps have no boxes to hide')
			]));
};
var $author$project$Main$scalePicker = function (model) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('no-print')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'background', 'var(--surface)'),
						A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--surface-bd)'),
						A2($elm$html$Html$Attributes$style, 'border-radius', '10px'),
						A2($elm$html$Html$Attributes$style, 'padding', '10px 12px 12px'),
						A2($elm$html$Html$Attributes$style, 'margin-bottom', '10px'),
						A2(
						$elm$html$Html$Attributes$style,
						'max-width',
						$elm$core$String$fromFloat($author$project$Main$totalWidth) + 'px'),
						A2($elm$html$Html$Attributes$style, 'box-sizing', 'border-box')
					]),
				_List_fromArray(
					[
						$author$project$Main$pickerTabs(model),
						function () {
						var _v0 = model.H;
						switch (_v0) {
							case 0:
								return $author$project$Main$pickerCards(
									_List_fromArray(
										[
											A2(
											$author$project$Main$scaleGroup,
											'Modes',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$Ionian, 'Major (Ionian)'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$Dorian, 'Dorian'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$Phrygian, 'Phrygian'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$Lydian, 'Lydian'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$Mixolydian, 'Mixolydian'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$Aeolian, 'Minor (Aeolian)'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$Locrian, 'Locrian')
												])),
											A2(
											$author$project$Main$scaleGroup,
											'Pentatonic',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$MajorPent, 'Major'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$MinorPent, 'Minor'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$MajorBlues, 'Major blues'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$Blues, 'Minor blues'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$DominantPent, 'Dominant'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$MinorSixPent, 'Minor 6')
												])),
											A2(
											$author$project$Main$scaleGroup,
											'Harmonic',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$HarmonicMajor, 'Major'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$HarmonicMinor, 'Minor'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$UkrainianDorian, 'Ukrainian Dorian'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$PhrygianDominant, 'Phrygian dominant')
												])),
											A2(
											$author$project$Main$scaleGroup,
											'Melodic',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$MelodicMajor, 'Major'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$MelodicMinor, 'Minor'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$DorianFlat2, 'Dorian ♭2'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$LydianAugmented, 'Lydian augmented'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$LydianDominant, 'Lydian dominant'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$LocrianNat2, 'Locrian ♮2'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$Altered, 'Altered')
												])),
											A2(
											$author$project$Main$scaleGroup,
											'Bebop',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$BebopDominant, 'Dominant'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$BebopMajor, 'Major'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$BebopMinor, 'Minor')
												])),
											A2(
											$author$project$Main$scaleGroup,
											'Symmetric',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$DimHalfWhole, 'Dim half-whole'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$DimWholeHalf, 'Dim whole-half'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$WholeTone, 'Whole tone')
												])),
											A2(
											$author$project$Main$scaleGroup,
											'Exotic',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$DoubleHarmonic, 'Double harmonic'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$HungarianMinor, 'Hungarian minor'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$Hirajoshi, 'Hirajoshi'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$InSen, 'In Sen')
												]))
										]));
							case 1:
								return $author$project$Main$pickerCards(
									_List_fromArray(
										[
											$author$project$Main$inKeyGroup(model),
											A2(
											$author$project$Main$scaleGroup,
											'CAGED shapes',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordMajor, 'Major'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordMinor, 'Minor'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordDom7, '7'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordMaj7, 'maj7'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordMin7, 'm7')
												])),
											A2(
											$author$project$Main$scaleGroup,
											'Power chords',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordPower, '5'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordPowerInv, 'Inverted'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordPowerFlat5, '♭5'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordPowerFull, '4-string'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordPowerAdd9, 'add9')
												])),
											A2(
											$author$project$Main$scaleGroup,
											'Double stops',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordFourths, 'Fourths'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordSixths, 'Sixths'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChordOctave, 'Octaves')
												]))
										]));
							case 2:
								return $author$project$Main$pickerCards(
									_List_fromArray(
										[
											A2(
											$author$project$Main$scaleGroup,
											'Triads',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$TriadMajor, 'Major'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$TriadMinor, 'Minor'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$TriadDim, 'Diminished'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$TriadAug, 'Augmented'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$TriadSus2, 'Sus2'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$TriadSus4, 'Sus4')
												])),
											A2(
											$author$project$Main$scaleGroup,
											'Arpeggios',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$ArpMaj7, 'maj7'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ArpDom7, '7'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ArpMin7, 'm7'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ArpHalfDim, 'm7♭5'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ArpDim7, 'dim7')
												]))
										]));
							default:
								return $author$project$Main$pickerCards(
									_List_fromArray(
										[
											A2(
											$author$project$Main$scaleGroup,
											'',
											_List_fromArray(
												[
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChromaticMajor, 'Major'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$ChromaticMinor, 'Minor'),
													A3($author$project$Main$scaleButton, model, $author$project$Main$Blank, 'None')
												]))
										]));
						}
					}()
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'display', 'flex'),
						A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
						A2($elm$html$Html$Attributes$style, 'gap', '8px'),
						A2($elm$html$Html$Attributes$style, 'margin-bottom', '10px'),
						A2(
						$elm$html$Html$Attributes$style,
						'max-width',
						$elm$core$String$fromFloat($author$project$Main$totalWidth) + 'px')
					]),
				_List_fromArray(
					[
						A2(
						$author$project$Main$scaleGroup,
						'Root',
						A2(
							$elm$core$List$map,
							$author$project$Main$rootButton(model),
							A2($elm$core$List$range, 0, 11))),
						function () {
						var boxed = $author$project$Main$boxedOf(
							$author$project$Main$activeNeck(model).a);
						return ($author$project$Main$isLassoed(boxed) || $author$project$Main$isChromatic(boxed)) ? $elm$html$Html$text('') : $author$project$Main$shapeGroup(model);
					}()
					]))
			]));
};
var $author$project$Main$SetStringSet = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Main$stringSetButton = F4(
	function (slot, board, set, lbl) {
		return A2(
			$elm$html$Html$button,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Events$onClick(
						A2($author$project$Main$SetStringSet, slot, set)),
						A2($elm$html$Html$Attributes$style, 'min-width', '80px')
					]),
				$author$project$Main$buttonBaseStyle(
					_Utils_eq(board.z, set))),
			_List_fromArray(
				[
					$elm$html$Html$text(lbl)
				]));
	});
var $author$project$Main$viewScaleTitle = function (board) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class(
				_Utils_eq(board.a, $author$project$Main$Blank) ? 'no-print' : ''),
				A2($elm$html$Html$Attributes$style, 'display', 'flex'),
				A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
				A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
				A2($elm$html$Html$Attributes$style, 'gap', '2px 20px'),
				A2($elm$html$Html$Attributes$style, 'margin-bottom', '6px')
			]),
		$author$project$Main$scaleTitleParts(board));
};
var $author$project$Main$neckHeading = F3(
	function (model, slot, board) {
		var open = model.P && _Utils_eq(slot, model.j);
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A3($author$project$Main$scaleHeadingButton, slot, open, board),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('print-only')
						]),
					_List_fromArray(
						[
							$author$project$Main$viewScaleTitle(board)
						])),
					open ? $author$project$Main$scalePicker(model) : $elm$html$Html$text(''),
					($author$project$Main$isTriad(board.a) && ($author$project$Main$stringCount(board.b) >= 3)) ? A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('no-print')
						]),
					_List_fromArray(
						[
							$author$project$Main$controlBlock(
							_List_fromArray(
								[
									A2(
									$author$project$Main$pickerGroup,
									'Strings',
									A2(
										$elm$core$List$cons,
										A4($author$project$Main$stringSetButton, slot, board, $author$project$Main$AllStrings, 'All'),
										A2(
											$elm$core$List$map,
											function (t) {
												return A4(
													$author$project$Main$stringSetButton,
													slot,
													board,
													$author$project$Main$StringTrio(t),
													$author$project$Main$stringSetSlug(
														$author$project$Main$StringTrio(t)));
											},
											A2(
												$elm$core$List$range,
												1,
												$author$project$Main$stringCount(board.b) - 2))))
								]))
						])) : $elm$html$Html$text('')
				]));
	});
var $author$project$Main$RemoveNeck = function (a) {
	return {$: 19, a: a};
};
var $author$project$Main$removeNeckButton = function (i) {
	return A2(
		$elm$html$Html$button,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('no-print'),
				A2(
				$elm$html$Html$Events$stopPropagationOn,
				'click',
				$elm$json$Json$Decode$succeed(
					_Utils_Tuple2(
						$author$project$Main$RemoveNeck(i),
						true))),
				$elm$html$Html$Attributes$title('Remove this neck'),
				A2($elm$html$Html$Attributes$style, 'flex', '0 0 auto'),
				A2($elm$html$Html$Attributes$style, 'padding', '2px 8px'),
				A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--btn-bd)'),
				A2($elm$html$Html$Attributes$style, 'border-radius', '6px'),
				A2($elm$html$Html$Attributes$style, 'cursor', 'pointer'),
				A2($elm$html$Html$Attributes$style, 'font-size', '15px'),
				A2($elm$html$Html$Attributes$style, 'line-height', '1.3'),
				A2($elm$html$Html$Attributes$style, 'font-family', 'inherit'),
				A2($elm$html$Html$Attributes$style, 'background', 'var(--btn-bg)'),
				A2($elm$html$Html$Attributes$style, 'color', 'var(--btn-text)')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text('×')
			]));
};
var $author$project$Main$anchorOffset = function (scale) {
	anchorOffset:
	while (true) {
		switch (scale.$) {
			case 0:
				return 3;
			case 2:
				return 3;
			case 3:
				return 3;
			case 4:
				return 5;
			case 5:
				return 7;
			case 6:
				return 8;
			case 7:
				return 10;
			case 11:
				return 10;
			case 12:
				return 5;
			case 15:
				return 5;
			case 19:
				return 2;
			case 20:
				return 3;
			case 22:
				return 9;
			case 30:
				return 7;
			case 33:
				return 7;
			case 9:
				return 2;
			case 13:
				return 3;
			case 16:
				return 7;
			case 17:
				return 3;
			case 21:
				return 5;
			case 23:
				return 11;
			case 24:
				return 10;
			case 25:
				return 3;
			case 26:
				return 5;
			case 27:
				return 3;
			case 29:
				return 3;
			case 34:
				return 3;
			case 37:
				return 3;
			case 40:
				return 3;
			case 43:
				return 3;
			case 45:
				return 3;
			case 46:
				return 3;
			case 61:
				var base = scale.a;
				var $temp$scale = base;
				scale = $temp$scale;
				continue anchorOffset;
			case 62:
				var base = scale.a;
				var $temp$scale = base;
				scale = $temp$scale;
				continue anchorOffset;
			case 63:
				var base = scale.a;
				var intervals = scale.b;
				var baseThird = A5(
					$author$project$Main$pickTone,
					base,
					$author$project$Main$scaleIntervals(base),
					0,
					3,
					4);
				var _v1 = A5($author$project$Main$pickTone, base, intervals, 0, 3, 4);
				switch (_v1) {
					case 3:
						if (baseThird === 3) {
							var $temp$scale = base;
							scale = $temp$scale;
							continue anchorOffset;
						} else {
							return 0;
						}
					case 4:
						if (baseThird === 4) {
							var $temp$scale = base;
							scale = $temp$scale;
							continue anchorOffset;
						} else {
							return 3;
						}
					default:
						var $temp$scale = base;
						scale = $temp$scale;
						continue anchorOffset;
				}
			default:
				return 0;
		}
	}
};
var $author$project$Main$anchorString = function (t) {
	return A2(
		$elm$core$Basics$min,
		6,
		$author$project$Main$stringCount(t));
};
var $author$project$Main$anchorOpen = function (t) {
	var a = $author$project$Main$anchorString(t);
	return A2(
		$elm$core$Basics$modBy,
		12,
		(A2($author$project$Main$openString, t, a) + $author$project$Main$referenceOpen(6)) - $author$project$Main$referenceOpen(a));
};
var $author$project$Main$boxWindow = _Utils_Tuple2(-1, 3);
var $author$project$Main$fifthInterval = function (scale) {
	fifthInterval:
	while (true) {
		switch (scale.$) {
			case 39:
				return 6;
			case 40:
				return 8;
			case 50:
				return 6;
			case 59:
				return 6;
			case 60:
				return 6;
			case 61:
				var base = scale.a;
				var $temp$scale = base;
				scale = $temp$scale;
				continue fifthInterval;
			case 62:
				var base = scale.a;
				var $temp$scale = base;
				scale = $temp$scale;
				continue fifthInterval;
			case 63:
				var base = scale.a;
				var intervals = scale.b;
				if (A2(
					$elm$core$List$member,
					$author$project$Main$fifthInterval(base),
					intervals)) {
					var $temp$scale = base;
					scale = $temp$scale;
					continue fifthInterval;
				} else {
					return 7;
				}
			default:
				return 7;
		}
	}
};
var $elm$core$List$minimum = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(
			A3($elm$core$List$foldl, $elm$core$Basics$min, x, xs));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$List$partition = F2(
	function (pred, list) {
		var step = F2(
			function (x, _v0) {
				var trues = _v0.a;
				var falses = _v0.b;
				return pred(x) ? _Utils_Tuple2(
					A2($elm$core$List$cons, x, trues),
					falses) : _Utils_Tuple2(
					trues,
					A2($elm$core$List$cons, x, falses));
			});
		return A3(
			$elm$core$List$foldr,
			step,
			_Utils_Tuple2(_List_Nil, _List_Nil),
			list);
	});
var $author$project$Main$fingerings = function (notes) {
	var stoppedAt = F2(
		function (f, s) {
			return A2(
				$elm$core$List$all,
				function (_v18) {
					var s2 = _v18.a;
					var g = _v18.b;
					return (!_Utils_eq(s2, s)) || (_Utils_cmp(g, f) > -1);
				},
				notes);
		});
	var inOrder = F3(
		function (current, finger, held) {
			return A2(
				$elm$core$List$all,
				function (_v16) {
					var other = _v16.a;
					var _v17 = _v16.b;
					var otherHeld = _v17.b;
					return (_Utils_cmp(other, finger) < 0) ? A2(
						$elm$core$List$all,
						function (s) {
							return A2(
								$elm$core$List$all,
								function (o) {
									return _Utils_cmp(s, o) < 0;
								},
								otherHeld);
						},
						held) : (_Utils_eq(other, finger) || A2(
						$elm$core$List$all,
						function (s) {
							return A2(
								$elm$core$List$all,
								function (o) {
									return _Utils_cmp(s, o) > 0;
								},
								otherHeld);
						},
						held));
				},
				current);
		});
	var fretted = A2(
		$elm$core$List$sortBy,
		function (_v15) {
			var s = _v15.a;
			var f = _v15.b;
			return _Utils_Tuple2(f, s);
		},
		A2(
			$elm$core$List$filter,
			function (_v14) {
				var f = _v14.b;
				return f > 0;
			},
			notes));
	var barreHolds = F3(
		function (finger, f, held) {
			var _v13 = _Utils_Tuple2(
				$elm$core$List$minimum(held),
				$elm$core$List$maximum(held));
			if ((!_v13.a.$) && (!_v13.b.$)) {
				var top = _v13.a.a;
				var bottom = _v13.b.a;
				return _Utils_eq(top, bottom) ? true : ((finger === 1) ? A2(
					$elm$core$List$all,
					stoppedAt(f),
					A2($elm$core$List$range, 1, bottom)) : (((bottom - top) <= 2) && A2(
					$elm$core$List$all,
					stoppedAt(f),
					A2($elm$core$List$range, top, bottom))));
			} else {
				return true;
			}
		});
	var place = F4(
		function (remaining, below, here, done) {
			if (!remaining.b) {
				return _List_fromArray(
					[
						_Utils_ap(done, here)
					]);
			} else {
				var _v1 = remaining.a;
				var s = _v1.a;
				var f = _v1.b;
				var rest = remaining.b;
				var _v2 = function () {
					if (here.b) {
						var _v4 = here.a;
						var _v5 = _v4.b;
						var g = _v5.a;
						return _Utils_eq(g, f) ? _Utils_Tuple3(below, here, done) : _Utils_Tuple3(
							A3(
								$elm$core$List$foldl,
								F2(
									function (_v6, m) {
										var k = _v6.a;
										return A2($elm$core$Basics$max, k, m);
									}),
								below,
								here),
							_List_Nil,
							_Utils_ap(done, here));
					} else {
						return _Utils_Tuple3(below, _List_Nil, done);
					}
				}();
				var floor = _v2.a;
				var current = _v2.b;
				var finished = _v2.c;
				return A2(
					$elm$core$List$concatMap,
					function (k) {
						var _v7 = A2(
							$elm$core$List$partition,
							function (_v8) {
								var k2 = _v8.a;
								return _Utils_eq(k2, k);
							},
							current);
						var mine = _v7.a;
						var others = _v7.b;
						var held = A2(
							$elm$core$List$cons,
							s,
							A2(
								$elm$core$List$concatMap,
								function (_v9) {
									var _v10 = _v9.b;
									var h = _v10.b;
									return h;
								},
								mine));
						return (A3(barreHolds, k, f, held) && A3(inOrder, others, k, held)) ? A4(
							place,
							rest,
							floor,
							A2(
								$elm$core$List$cons,
								_Utils_Tuple2(
									k,
									_Utils_Tuple2(f, held)),
								others),
							finished) : _List_Nil;
					},
					A2($elm$core$List$range, floor + 1, 4));
			}
		});
	return A2(
		$elm$core$List$map,
		$elm$core$List$map(
			function (_v11) {
				var k = _v11.a;
				var _v12 = _v11.b;
				var f = _v12.a;
				var held = _v12.b;
				return _Utils_Tuple2(
					k,
					A2(
						$elm$core$List$map,
						function (s) {
							return _Utils_Tuple2(s, f);
						},
						held));
			}),
		A4(place, fretted, 0, _List_Nil, _List_Nil));
};
var $elm$core$Basics$pi = _Basics_pi;
var $elm$core$Basics$degrees = function (angleInDegrees) {
	return (angleInDegrees * $elm$core$Basics$pi) / 180;
};
var $author$project$Main$fretAlong = function (f) {
	var wire = function (k) {
		return 648 * (1 - A2($elm$core$Basics$pow, 2, (-k) / 12));
	};
	return wire(f) - (0.35 * (wire(f) - wire(f - 1)));
};
var $author$project$Main$knuckleDepth = 15;
var $author$project$Main$knuckleSpacings = _List_fromArray(
	[14, 16, 18, 20, 22]);
var $author$project$Main$leanCap = 30;
var $author$project$Main$splay = function (finger) {
	return (finger === 1) ? 10 : 30;
};
var $author$project$Main$stringGap = function (along) {
	return 7.2 + ((3 * along) / 324);
};
var $elm$core$Basics$tan = _Basics_tan;
var $author$project$Main$strain = function (hand) {
	var top = A2(
		$elm$core$Maybe$withDefault,
		1,
		$elm$core$List$minimum(
			A2(
				$elm$core$List$concatMap,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$Tuple$second,
					$elm$core$List$map($elm$core$Tuple$first)),
				hand)));
	var need = F2(
		function (spacing, _v4) {
			var finger = _v4.a;
			var held = _v4.b;
			if (held.b) {
				var _v3 = held.a;
				var fret = _v3.b;
				var more = held.b;
				var deepest = A2(
					$elm$core$Maybe$withDefault,
					top,
					$elm$core$List$maximum(
						A2($elm$core$List$map, $elm$core$Tuple$first, held)));
				var along = $author$project$Main$fretAlong(fret);
				var across = $author$project$Main$knuckleDepth + ((deepest - top) * $author$project$Main$stringGap(along));
				return $elm$core$Maybe$Just(
					_Utils_Tuple2(
						along - ((finger - 1) * spacing),
						((finger === 1) && (!$elm$core$List$isEmpty(more))) ? 1 : A2(
							$elm$core$Basics$min,
							$author$project$Main$leanCap,
							across * $elm$core$Basics$tan(
								$elm$core$Basics$degrees(
									$author$project$Main$splay(finger))))));
			} else {
				return $elm$core$Maybe$Nothing;
			}
		});
	var leanAt = function (spacing) {
		var needs = A2(
			$elm$core$List$filterMap,
			need(spacing),
			hand);
		return A2(
			$elm$core$Maybe$withDefault,
			0,
			$elm$core$List$maximum(
				A2(
					$elm$core$List$concatMap,
					function (_v0) {
						var at = _v0.a;
						var room = _v0.b;
						return A2(
							$elm$core$List$map,
							function (_v1) {
								var at2 = _v1.a;
								var room2 = _v1.b;
								return (at - at2) / (room + room2);
							},
							needs);
					},
					needs)));
	};
	return A2(
		$elm$core$Maybe$withDefault,
		0,
		$elm$core$List$minimum(
			A2($elm$core$List$map, leanAt, $author$project$Main$knuckleSpacings)));
};
var $author$project$Main$fingering = function (notes) {
	return $elm$core$List$head(
		A2(
			$elm$core$List$sortBy,
			$elm$core$Tuple$second,
			A2(
				$elm$core$List$filter,
				function (_v0) {
					var handStrain = _v0.b;
					return handStrain <= 1;
				},
				A2(
					$elm$core$List$map,
					function (hand) {
						return _Utils_Tuple2(
							hand,
							$author$project$Main$strain(hand));
					},
					$author$project$Main$fingerings(notes)))));
};
var $author$project$Main$seventhOf = function (scale) {
	seventhOf:
	while (true) {
		switch (scale.$) {
			case 0:
				return -1;
			case 1:
				return 10;
			case 2:
				return -1;
			case 3:
				return 11;
			case 8:
				return 10;
			case 4:
				return 10;
			case 7:
				return 10;
			case 5:
				return 10;
			case 6:
				return 11;
			case 9:
				return 10;
			case 10:
				return 10;
			case 11:
				return 10;
			case 12:
				return -1;
			case 13:
				return 11;
			case 14:
				return 11;
			case 15:
				return 10;
			case 16:
				return 10;
			case 17:
				return 10;
			case 18:
				return 11;
			case 19:
				return 10;
			case 20:
				return 11;
			case 21:
				return 10;
			case 22:
				return 10;
			case 23:
				return 10;
			case 24:
				return 10;
			case 25:
				return 11;
			case 26:
				return 10;
			case 27:
				return 10;
			case 28:
				return 11;
			case 29:
				return 10;
			case 30:
				return 11;
			case 31:
				return 11;
			case 32:
				return -1;
			case 33:
				return 10;
			case 34:
				return -1;
			case 35:
				return -1;
			case 36:
				return -1;
			case 37:
				return -1;
			case 38:
				return -1;
			case 39:
				return -1;
			case 40:
				return -1;
			case 41:
				return -1;
			case 42:
				return -1;
			case 43:
				return -1;
			case 44:
				return -1;
			case 45:
				return 10;
			case 46:
				return 11;
			case 47:
				return 10;
			case 48:
				return -1;
			case 49:
				return -1;
			case 50:
				return -1;
			case 51:
				return -1;
			case 52:
				return -1;
			case 53:
				return -1;
			case 54:
				return -1;
			case 55:
				return -1;
			case 56:
				return 11;
			case 57:
				return 10;
			case 58:
				return 10;
			case 59:
				return 10;
			case 60:
				return 9;
			case 61:
				var base = scale.a;
				var $temp$scale = base;
				scale = $temp$scale;
				continue seventhOf;
			case 62:
				var base = scale.a;
				var $temp$scale = base;
				scale = $temp$scale;
				continue seventhOf;
			default:
				var base = scale.a;
				var intervals = scale.b;
				return A5(
					$author$project$Main$pickTone,
					base,
					intervals,
					$author$project$Main$seventhOf(base),
					10,
					11);
		}
	}
};
var $author$project$Main$stringWorth = 0.3;
var $author$project$Main$voicingRank = F4(
	function (tuning, root, _v0, notes) {
		var hand = _v0.a;
		var handStrain = _v0.b;
		var tone = function (_v1) {
			var s = _v1.a;
			var f = _v1.b;
			return A2(
				$elm$core$Basics$modBy,
				12,
				A3($author$project$Main$noteAt, tuning, s, f) - root);
		};
		var thirds = $elm$core$List$length(
			A2(
				$elm$core$List$filter,
				function (t) {
					return (t === 3) || (t === 4);
				},
				A2($elm$core$List$map, tone, notes)));
		var bass = A2(
			$elm$core$Maybe$withDefault,
			0,
			A2(
				$elm$core$Maybe$map,
				tone,
				$elm$core$List$head(
					$elm$core$List$reverse(notes))));
		return _List_fromArray(
			[
				(!bass) ? 0 : 1,
				$elm$core$Basics$round(
				100 * (handStrain - ($author$project$Main$stringWorth * $elm$core$List$length(notes)))),
				$elm$core$List$length(hand),
				(thirds > 1) ? 1 : 0,
				-$elm$core$List$length(
				A2(
					$elm$core$List$filter,
					$elm$core$Basics$eq(0),
					A2($elm$core$List$map, $elm$core$Tuple$second, notes)))
			]);
	});
var $author$project$Main$chordSearch = F4(
	function (tuning, scale, root, _v0) {
		var lo = _v0.a;
		var hi = _v0.b;
		var tones = $author$project$Main$scaleIntervals(scale);
		var tone = function (_v4) {
			var s = _v4.a;
			var f = _v4.b;
			return A2(
				$elm$core$Basics$modBy,
				12,
				A3($author$project$Main$noteAt, tuning, s, f) - root);
		};
		var n = $author$project$Main$stringCount(tuning);
		var shortest = A2($elm$core$Basics$min, 4, n);
		var fretsOn = function (s) {
			return A2(
				$elm$core$List$filter,
				function (f) {
					return A2(
						$elm$core$List$member,
						tone(
							_Utils_Tuple2(s, f)),
						tones);
				},
				A2(
					$elm$core$List$range,
					A2($elm$core$Basics$max, 0, lo),
					A2($elm$core$Basics$min, $author$project$Main$numFrets, hi)));
		};
		var fits = function (notes) {
			var along = A2(
				$elm$core$List$map,
				A2($elm$core$Basics$composeR, $elm$core$Tuple$second, $author$project$Main$fretAlong),
				A2(
					$elm$core$List$filter,
					function (_v3) {
						var f = _v3.b;
						return f > 0;
					},
					notes));
			var _v2 = _Utils_Tuple2(
				$elm$core$List$maximum(along),
				$elm$core$List$minimum(along));
			if ((!_v2.a.$) && (!_v2.b.$)) {
				var top = _v2.a.a;
				var bottom = _v2.b.a;
				return (top - bottom) <= 120;
			} else {
				return true;
			}
		};
		var essential = A2(
			$elm$core$List$filter,
			function (t) {
				return t >= 0;
			},
			_List_fromArray(
				[
					0,
					$author$project$Main$thirdOf(scale),
					$author$project$Main$seventhOf(scale),
					($author$project$Main$fifthInterval(scale) === 7) ? (-1) : $author$project$Main$fifthInterval(scale)
				]));
		var holds = function (notes) {
			return A2(
				$elm$core$List$all,
				function (t) {
					return A2(
						$elm$core$List$member,
						t,
						A2($elm$core$List$map, tone, notes));
				},
				essential);
		};
		var build = F3(
			function (s, bottom, acc) {
				return (_Utils_cmp(s, bottom) > 0) ? _List_fromArray(
					[
						$elm$core$List$reverse(acc)
					]) : A2(
					$elm$core$List$concatMap,
					function (f) {
						var next = A2(
							$elm$core$List$cons,
							_Utils_Tuple2(s, f),
							acc);
						return fits(next) ? A3(build, s + 1, bottom, next) : _List_Nil;
					},
					fretsOn(s));
			});
		var runs = A2(
			$elm$core$List$concatMap,
			function (top) {
				return A2(
					$elm$core$List$concatMap,
					function (bottom) {
						return A3(build, top, bottom, _List_Nil);
					},
					A2(
						$elm$core$List$range,
						(top + shortest) - 1,
						A2($elm$core$Basics$min, n, top + 5)));
			},
			A2($elm$core$List$range, 1, n));
		return A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$first,
			$elm$core$List$head(
				A2(
					$elm$core$List$sortBy,
					function (_v1) {
						var notes = _v1.a;
						var hand = _v1.b;
						return A4($author$project$Main$voicingRank, tuning, root, hand, notes);
					},
					A2(
						$elm$core$List$filterMap,
						function (notes) {
							return A2(
								$elm$core$Maybe$map,
								function (hand) {
									return _Utils_Tuple2(notes, hand);
								},
								$author$project$Main$fingering(notes));
						},
						A2($elm$core$List$filter, holds, runs)))));
	});
var $author$project$Main$pentAnchor = function (b) {
	switch (b) {
		case 1:
			return 0;
		case 2:
			return 3;
		case 3:
			return 5;
		case 4:
			return 7;
		default:
			return 10;
	}
};
var $author$project$Main$windowOpen = function (s) {
	return (s <= 6) ? $author$project$Main$referenceOpen(s) : $author$project$Main$referenceOpen(
		A2($elm$core$Basics$modBy, 5, s - 2) + 2);
};
var $author$project$Main$stringShift = F2(
	function (tuning, s) {
		var standardInterval = $author$project$Main$windowOpen(s) - $author$project$Main$windowOpen(6);
		var interval = A2($author$project$Main$openString, tuning, s) - $author$project$Main$anchorOpen(tuning);
		return -(A2($elm$core$Basics$modBy, 12, (interval - standardInterval) + 6) - 6);
	});
var $author$project$Main$cagedVoicings = F3(
	function (tuning, scale, root) {
		var shapeOf = function (b) {
			return A2(
				$elm$core$Basics$modBy,
				5,
				b + ((!$author$project$Main$anchorOffset(scale)) ? 3 : 2));
		};
		var radius = function (shape) {
			return function (size) {
				return 20 + (2.5 * size);
			}(
				A2(
					$elm$core$Maybe$withDefault,
					0,
					$elm$core$List$head(
						A2(
							$elm$core$List$drop,
							shape,
							_List_fromArray(
								[0, 2, 4, 1, 3])))));
		};
		var n = $author$project$Main$stringCount(tuning);
		var dedupe = F2(
			function (found, voicing) {
				return A2(
					$elm$core$List$any,
					function (v) {
						return _Utils_eq(v.q, voicing.q);
					},
					found) ? found : _Utils_ap(
					found,
					_List_fromArray(
						[voicing]));
			});
		var anchor = A2(
			$elm$core$Basics$modBy,
			12,
			(root - $author$project$Main$anchorOffset(scale)) - $author$project$Main$anchorOpen(tuning));
		var inBox = F2(
			function (b, octave) {
				var shifts = A2(
					$elm$core$List$map,
					$author$project$Main$stringShift(tuning),
					A2($elm$core$List$range, 1, n));
				var a = (anchor + $author$project$Main$pentAnchor(b + 1)) + (12 * octave);
				var _v0 = $author$project$Main$boxWindow;
				var loOff = _v0.a;
				var hiOff = _v0.b;
				var hi = (a + hiOff) + A2(
					$elm$core$Maybe$withDefault,
					0,
					$elm$core$List$maximum(shifts));
				var lo = (a + loOff) + A2(
					$elm$core$Maybe$withDefault,
					0,
					$elm$core$List$minimum(shifts));
				return A2(
					$elm$core$Maybe$map,
					function (notes) {
						return {
							aw: shapeOf(b),
							q: notes,
							ba: radius(
								shapeOf(b))
						};
					},
					A4(
						$author$project$Main$chordSearch,
						tuning,
						scale,
						root,
						_Utils_Tuple2(lo, hi)));
			});
		return A3(
			$elm$core$List$foldl,
			F2(
				function (v, found) {
					return A2(dedupe, found, v);
				}),
			_List_Nil,
			A2(
				$elm$core$List$concatMap,
				function (octave) {
					return A2(
						$elm$core$List$filterMap,
						function (b) {
							return A2(inBox, b, octave);
						},
						A2($elm$core$List$range, 0, 4));
				},
				_List_fromArray(
					[-1, 0, 1])));
	});
var $author$project$Main$barreOf = function (voicing) {
	return A2(
		$elm$core$Maybe$andThen,
		function (_v0) {
			var hand = _v0.a;
			var _v1 = A2(
				$elm$core$List$filter,
				function (_v2) {
					var finger = _v2.a;
					return finger === 1;
				},
				hand);
			if (((_v1.b && _v1.a.b.b) && _v1.a.b.b.b) && (!_v1.b.b)) {
				var _v3 = _v1.a;
				var held = _v3.b;
				var _v4 = held.a;
				var fret = _v4.b;
				var _v5 = held.b;
				return $elm$core$Maybe$Just(
					_Utils_Tuple3(
						fret,
						1,
						A2(
							$elm$core$Maybe$withDefault,
							1,
							$elm$core$List$maximum(
								A2($elm$core$List$map, $elm$core$Tuple$first, held)))));
			} else {
				return $elm$core$Maybe$Nothing;
			}
		},
		$author$project$Main$fingering(voicing.q));
};
var $elm$svg$Svg$line = $elm$svg$Svg$trustedNode('line');
var $author$project$Main$noteX = function (f) {
	return (!f) ? ($author$project$Main$leftMargin + ($author$project$Main$nutWidth * 0.5)) : (($author$project$Main$leftMargin + $author$project$Main$nutWidth) + ($author$project$Main$fretWidth * (f - 0.5)));
};
var $author$project$Main$topMargin = 30;
var $author$project$Main$stringY = function (s) {
	return $author$project$Main$topMargin + ($author$project$Main$stringSpacing * (s - 1));
};
var $elm$svg$Svg$Attributes$x1 = _VirtualDom_attribute('x1');
var $elm$svg$Svg$Attributes$x2 = _VirtualDom_attribute('x2');
var $elm$svg$Svg$Attributes$y1 = _VirtualDom_attribute('y1');
var $elm$svg$Svg$Attributes$y2 = _VirtualDom_attribute('y2');
var $author$project$Main$drawBarre = F2(
	function (color, voicing) {
		return A2(
			$elm$core$Maybe$map,
			function (_v0) {
				var fret = _v0.a;
				var top = _v0.b;
				var bottom = _v0.c;
				return A2(
					$elm$svg$Svg$line,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$x1(
							$elm$core$String$fromFloat(
								$author$project$Main$noteX(fret))),
							$elm$svg$Svg$Attributes$x2(
							$elm$core$String$fromFloat(
								$author$project$Main$noteX(fret))),
							$elm$svg$Svg$Attributes$y1(
							$elm$core$String$fromFloat(
								$author$project$Main$stringY(top))),
							$elm$svg$Svg$Attributes$y2(
							$elm$core$String$fromFloat(
								$author$project$Main$stringY(bottom))),
							$elm$svg$Svg$Attributes$stroke(color),
							$elm$svg$Svg$Attributes$strokeWidth('12'),
							$elm$svg$Svg$Attributes$strokeLinecap('round')
						]),
					_List_Nil);
			},
			$author$project$Main$barreOf(voicing));
	});
var $author$project$Main$ringColor = F3(
	function (board, muted, inv) {
		return (!board.s) ? A2($author$project$Main$inversionColor, muted, inv) : (muted ? 'var(--inv-off)' : 'var(--text-strong)');
	});
var $author$project$Main$bounds = function (pts) {
	var ys = A2($elm$core$List$map, $elm$core$Tuple$second, pts);
	var xs = A2($elm$core$List$map, $elm$core$Tuple$first, pts);
	var lo = A2(
		$elm$core$Basics$composeR,
		$elm$core$List$minimum,
		$elm$core$Maybe$withDefault(0));
	var hi = A2(
		$elm$core$Basics$composeR,
		$elm$core$List$maximum,
		$elm$core$Maybe$withDefault(0));
	return _Utils_Tuple2(
		_Utils_Tuple2(
			lo(xs),
			hi(xs)),
		_Utils_Tuple2(
			lo(ys),
			hi(ys)));
};
var $author$project$Main$fretLineX = function (f) {
	return ($author$project$Main$leftMargin + $author$project$Main$nutWidth) + ($author$project$Main$fretWidth * f);
};
var $author$project$Main$hatchOrigin = _Utils_Tuple2(
	$author$project$Main$fretLineX(0),
	$author$project$Main$stringY(1));
var $author$project$Main$hatchClipped = F4(
	function (id, shape, box, b) {
		return A2(
			$elm$svg$Svg$g,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$svg$Svg$clipPath,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$id(id)
						]),
					shape),
					A2(
					$elm$svg$Svg$g,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$clipPath('url(#' + (id + ')'))
						]),
					_List_fromArray(
						[
							A3($author$project$Main$hatchTexture, b, $author$project$Main$hatchOrigin, box)
						]))
				]));
	});
var $author$project$Main$triadFillPct = '18%';
var $author$project$Main$inversionFill = F2(
	function (muted, inv) {
		return 'color-mix(in srgb, ' + (A2($author$project$Main$inversionColor, muted, inv) + (' ' + ($author$project$Main$triadFillPct + ', var(--bg))')));
	});
var $author$project$Main$pointsAttr = function (verts) {
	return A2(
		$elm$core$String$join,
		' ',
		A2(
			$elm$core$List$map,
			function (_v0) {
				var x = _v0.a;
				var y = _v0.b;
				return $elm$core$String$fromFloat(x) + (',' + $elm$core$String$fromFloat(y));
			},
			verts));
};
var $elm$svg$Svg$polygon = $elm$svg$Svg$trustedNode('polygon');
var $elm$core$Basics$sqrt = _Basics_sqrt;
var $author$project$Main$triadLassoRadius = function (triad) {
	return triad.ba;
};
var $elm$core$String$append = _String_append;
var $author$project$Main$triadPath = function (triad) {
	return A2(
		$elm$core$String$append,
		'M ',
		A2(
			$elm$core$String$join,
			' L ',
			A2(
				$elm$core$List$map,
				function (_v0) {
					var s = _v0.a;
					var f = _v0.b;
					return $elm$core$String$fromFloat(
						$author$project$Main$noteX(f)) + (',' + $elm$core$String$fromFloat(
						$author$project$Main$stringY(s)));
				},
				triad.q)));
};
var $author$project$Main$triadCapsule = F3(
	function (triad, inset, attrs) {
		return A2(
			$elm$svg$Svg$path,
			A2(
				$elm$core$List$cons,
				$elm$svg$Svg$Attributes$d(
					$author$project$Main$triadPath(triad)),
				A2(
					$elm$core$List$cons,
					$elm$svg$Svg$Attributes$fill('none'),
					A2(
						$elm$core$List$cons,
						$elm$svg$Svg$Attributes$strokeWidth(
							$elm$core$String$fromFloat(
								2 * ($author$project$Main$triadLassoRadius(triad) - inset))),
						A2(
							$elm$core$List$cons,
							$elm$svg$Svg$Attributes$strokeLinecap('round'),
							A2(
								$elm$core$List$cons,
								$elm$svg$Svg$Attributes$strokeLinejoin('round'),
								attrs))))),
			_List_Nil);
	});
var $author$project$Main$triadFill = F4(
	function (board, index, muted, triad) {
		if ($author$project$Main$isMono(board)) {
			var r = $author$project$Main$triadLassoRadius(triad);
			var pts = A2(
				$elm$core$List$map,
				function (_v7) {
					var s = _v7.a;
					var f = _v7.b;
					return _Utils_Tuple2(
						$author$project$Main$noteX(f),
						$author$project$Main$stringY(s));
				},
				triad.q);
			var num = $elm$core$String$fromFloat;
			var disc = function (_v6) {
				var x = _v6.a;
				var y = _v6.b;
				return A2(
					$elm$svg$Svg$circle,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$cx(
							num(x)),
							$elm$svg$Svg$Attributes$cy(
							num(y)),
							$elm$svg$Svg$Attributes$r(
							num(r))
						]),
					_List_Nil);
			};
			var band = F2(
				function (_v4, _v5) {
					var ax = _v4.a;
					var ay = _v4.b;
					var bx = _v5.a;
					var by = _v5.b;
					var len = A2(
						$elm$core$Basics$max,
						0.001,
						$elm$core$Basics$sqrt(
							A2($elm$core$Basics$pow, bx - ax, 2) + A2($elm$core$Basics$pow, by - ay, 2)));
					var nx = ((-(by - ay)) / len) * r;
					var ny = ((bx - ax) / len) * r;
					return A2(
						$elm$svg$Svg$polygon,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$points(
								$author$project$Main$pointsAttr(
									_List_fromArray(
										[
											_Utils_Tuple2(ax + nx, ay + ny),
											_Utils_Tuple2(bx + nx, by + ny),
											_Utils_Tuple2(bx - nx, by - ny),
											_Utils_Tuple2(ax - nx, ay - ny)
										])))
							]),
						_List_Nil);
				});
			var bands = function () {
				if (pts.b) {
					var first = pts.a;
					var rest = pts.b;
					return A3(
						$elm$core$List$map2,
						band,
						A2($elm$core$List$cons, first, rest),
						rest);
				} else {
					return _List_Nil;
				}
			}();
			var _v0 = $author$project$Main$bounds(pts);
			var _v1 = _v0.a;
			var xa = _v1.a;
			var xb = _v1.b;
			var _v2 = _v0.b;
			var ya = _v2.a;
			var yb = _v2.b;
			return A2(
				$elm$svg$Svg$g,
				_List_Nil,
				A2(
					$elm$core$List$cons,
					A3(
						$author$project$Main$triadCapsule,
						triad,
						0,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$stroke('var(--bg)')
							])),
					muted ? _List_Nil : _List_fromArray(
						[
							A4(
							$author$project$Main$hatchClipped,
							board.an + ('clip-triad-' + $elm$core$String$fromInt(index)),
							_Utils_ap(
								A2($elm$core$List$map, disc, pts),
								bands),
							_Utils_Tuple2(
								_Utils_Tuple2(xa - r, xb + r),
								_Utils_Tuple2(ya - r, yb + r)),
							triad.aw + 1)
						])));
		} else {
			if (board.s === 2) {
				return A3(
					$author$project$Main$triadCapsule,
					triad,
					0,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$stroke('var(--bg)')
						]));
			} else {
				return A3(
					$author$project$Main$triadCapsule,
					triad,
					0,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$stroke(
							A2($author$project$Main$inversionFill, muted, triad.aw))
						]));
			}
		}
	});
var $elm$svg$Svg$Attributes$fillRule = _VirtualDom_attribute('fill-rule');
var $author$project$Main$pillOutline = F2(
	function (pts, r) {
		var unit = function (_v13) {
			var _v14 = _v13.a;
			var ax = _v14.a;
			var ay = _v14.b;
			var _v15 = _v13.b;
			var bx = _v15.a;
			var by = _v15.b;
			var len = A2(
				$elm$core$Basics$max,
				0.001,
				$elm$core$Basics$sqrt(
					A2($elm$core$Basics$pow, bx - ax, 2) + A2($elm$core$Basics$pow, by - ay, 2)));
			return _Utils_Tuple2((bx - ax) / len, (by - ay) / len);
		};
		var segs = function () {
			if (pts.b) {
				var first = pts.a;
				var rest = pts.b;
				return A3(
					$elm$core$List$map2,
					$elm$core$Tuple$pair,
					A2($elm$core$List$cons, first, rest),
					rest);
			} else {
				return _List_Nil;
			}
		}();
		var scale = F2(
			function (k, _v11) {
				var x = _v11.a;
				var y = _v11.b;
				return _Utils_Tuple2(k * x, k * y);
			});
		var num = $elm$core$String$fromFloat;
		var pt = function (_v10) {
			var x = _v10.a;
			var y = _v10.b;
			return num(x) + (' ' + num(y));
		};
		var normal = function (_v9) {
			var dx = _v9.a;
			var dy = _v9.b;
			return _Utils_Tuple2(-dy, dx);
		};
		var dirs = A2($elm$core$List$map, unit, segs);
		var cross = F2(
			function (_v7, _v8) {
				var ax = _v7.a;
				var ay = _v7.b;
				var bx = _v8.a;
				var by = _v8.b;
				return (ax * by) - (ay * bx);
			});
		var sweepOf = F2(
			function (a, b) {
				return (A2(cross, a, b) > 0) ? '1' : '0';
			});
		var bends = A4(
			$elm$core$List$map3,
			F3(
				function (p, d1, d2) {
					return _Utils_Tuple3(p, d1, d2);
				}),
			A2($elm$core$List$drop, 1, pts),
			dirs,
			A2($elm$core$List$drop, 1, dirs));
		var arc = F2(
			function (to, sweep) {
				return ' A' + (num(r) + (' ' + (num(r) + (' 0 0 ' + (sweep + (' ' + pt(to)))))));
			});
		var add = F2(
			function (_v5, _v6) {
				var ax = _v5.a;
				var ay = _v5.b;
				var bx = _v6.a;
				var by = _v6.b;
				return _Utils_Tuple2(ax + bx, ay + by);
			});
		var join = F4(
			function (side, p, d1, d2) {
				var outer = (side * A2(cross, d1, d2)) < 0;
				var n2 = A2(
					scale,
					side,
					normal(d2));
				var n1 = A2(
					scale,
					side,
					normal(d1));
				var dot = (n1.a * n2.a) + (n1.b * n2.b);
				var _v4 = (side > 0) ? _Utils_Tuple2(n1, n2) : _Utils_Tuple2(n2, n1);
				var from = _v4.a;
				var to = _v4.b;
				return outer ? (' L' + (pt(
					A2(
						add,
						p,
						A2(scale, r, from))) + A2(
					arc,
					A2(
						add,
						p,
						A2(scale, r, to)),
					A2(sweepOf, from, to)))) : (' L' + pt(
					A2(
						add,
						p,
						A2(
							scale,
							r / (1 + dot),
							A2(add, n1, n2)))));
			});
		var _v0 = _Utils_Tuple3(
			$elm$core$List$head(pts),
			$elm$core$List$head(
				$elm$core$List$reverse(pts)),
			_Utils_Tuple2(
				$elm$core$List$head(dirs),
				$elm$core$List$head(
					$elm$core$List$reverse(dirs))));
		if ((((!_v0.a.$) && (!_v0.b.$)) && (!_v0.c.a.$)) && (!_v0.c.b.$)) {
			var p0 = _v0.a.a;
			var pm = _v0.b.a;
			var _v1 = _v0.c;
			var d0 = _v1.a.a;
			var dm = _v1.b.a;
			var nm = normal(dm);
			var n0 = normal(d0);
			return 'M' + (pt(
				A2(
					add,
					p0,
					A2(scale, r, n0))) + ($elm$core$String$concat(
				A2(
					$elm$core$List$map,
					function (_v2) {
						var p = _v2.a;
						var d1 = _v2.b;
						var d2 = _v2.c;
						return A4(join, 1, p, d1, d2);
					},
					bends)) + (' L' + (pt(
				A2(
					add,
					pm,
					A2(scale, r, nm))) + (A2(
				arc,
				A2(
					add,
					pm,
					A2(scale, -r, nm)),
				'0') + ($elm$core$String$concat(
				A2(
					$elm$core$List$map,
					function (_v3) {
						var p = _v3.a;
						var d1 = _v3.b;
						var d2 = _v3.c;
						return A4(join, -1, p, d1, d2);
					},
					$elm$core$List$reverse(bends))) + (' L' + (pt(
				A2(
					add,
					p0,
					A2(scale, -r, n0))) + (A2(
				arc,
				A2(
					add,
					p0,
					A2(scale, r, n0)),
				'0') + 'Z ')))))))));
		} else {
			return '';
		}
	});
var $author$project$Main$triadLassoInset = 3;
var $author$project$Main$triadRing = F4(
	function (_v0, ringFill, _v1, triad) {
		var r = $author$project$Main$triadLassoRadius(triad);
		var pts = A2(
			$elm$core$List$map,
			function (_v2) {
				var s = _v2.a;
				var f = _v2.b;
				return _Utils_Tuple2(
					$author$project$Main$noteX(f),
					$author$project$Main$stringY(s));
			},
			triad.q);
		return _List_fromArray(
			[
				A2(
				$elm$svg$Svg$path,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$d(
						_Utils_ap(
							A2($author$project$Main$pillOutline, pts, r),
							A2($author$project$Main$pillOutline, pts, r - $author$project$Main$triadLassoInset))),
						$elm$svg$Svg$Attributes$fill(ringFill),
						$elm$svg$Svg$Attributes$fillRule('evenodd')
					]),
				_List_Nil)
			]);
	});
var $author$project$Main$drawLassos = F3(
	function (board, withBarres, unsorted) {
		var voicings = A2(
			$elm$core$List$sortBy,
			function (triad) {
				return -$author$project$Main$triadLassoRadius(triad);
			},
			unsorted);
		var muted = function (triad) {
			var _v0 = board.v;
			if (_v0.$ === 1) {
				return false;
			} else {
				var _v1 = _v0.a;
				var lo = _v1.a;
				var hi = _v1.b;
				return !A2(
					$elm$core$List$all,
					function (_v2) {
						var f = _v2.b;
						return (_Utils_cmp(f, lo) > -1) && (_Utils_cmp(f, hi) < 1);
					},
					triad.q);
			}
		};
		return _Utils_ap(
			A2(
				$elm$core$List$indexedMap,
				F2(
					function (i, triad) {
						return A4(
							$author$project$Main$triadFill,
							board,
							i,
							muted(triad),
							triad);
					}),
				voicings),
			_Utils_ap(
				$elm$core$List$concat(
					A2(
						$elm$core$List$indexedMap,
						F2(
							function (i, triad) {
								return A4(
									$author$project$Main$triadRing,
									board.an,
									A3(
										$author$project$Main$ringColor,
										board,
										muted(triad),
										triad.aw),
									i,
									triad);
							}),
						voicings)),
				withBarres ? A2(
					$elm$core$List$filterMap,
					function (triad) {
						return A2(
							$author$project$Main$drawBarre,
							A3(
								$author$project$Main$ringColor,
								board,
								muted(triad),
								triad.aw),
							triad);
					},
					voicings) : _List_Nil));
	});
var $author$project$Main$anchorScaleSet = function (scale) {
	return A2(
		$elm$core$List$map,
		function (i) {
			return A2(
				$elm$core$Basics$modBy,
				12,
				i + $author$project$Main$anchorOffset(scale));
		},
		$author$project$Main$scaleIntervals(scale));
};
var $author$project$Main$deriveBox = F3(
	function (tuning, scale, b) {
		var strings = A2(
			$elm$core$List$range,
			1,
			$author$project$Main$stringCount(tuning));
		var scaleSet = $author$project$Main$anchorScaleSet(scale);
		var degreeAt = F2(
			function (s, off) {
				return A2(
					$elm$core$Basics$modBy,
					12,
					(A2($author$project$Main$openString, tuning, s) - $author$project$Main$anchorOpen(tuning)) + off);
			});
		var inScale = F2(
			function (s, off) {
				return A2(
					$elm$core$List$member,
					A2(degreeAt, s, off),
					scaleSet);
			});
		var anchor = $author$project$Main$pentAnchor(b);
		var _v0 = $author$project$Main$boxWindow;
		var loOff = _v0.a;
		var hiOff = _v0.b;
		var lo = anchor + loOff;
		var degreesIn = function (upper) {
			return A3(
				$elm$core$List$foldl,
				F2(
					function (d, acc) {
						return A2($elm$core$List$member, d, acc) ? acc : A2($elm$core$List$cons, d, acc);
					}),
				_List_Nil,
				A2(
					$elm$core$List$concatMap,
					function (s) {
						return A2(
							$elm$core$List$filterMap,
							function (off) {
								return A2(inScale, s, off) ? $elm$core$Maybe$Just(
									A2(degreeAt, s, off)) : $elm$core$Maybe$Nothing;
							},
							A2(
								$elm$core$List$range,
								lo + A2($author$project$Main$stringShift, tuning, s),
								upper + A2($author$project$Main$stringShift, tuning, s)));
					},
					strings));
		};
		var grow = function (upper) {
			grow:
			while (true) {
				if ((_Utils_cmp(
					$elm$core$List$length(
						degreesIn(upper)),
					$elm$core$List$length(scaleSet)) > -1) || ((upper - lo) >= 24)) {
					return upper;
				} else {
					var $temp$upper = upper + 1;
					upper = $temp$upper;
					continue grow;
				}
			}
		};
		var hi = grow(anchor + hiOff);
		var forString = function (s) {
			var offs = A2(
				$elm$core$List$filter,
				inScale(s),
				A2(
					$elm$core$List$range,
					lo + A2($author$project$Main$stringShift, tuning, s),
					hi + A2($author$project$Main$stringShift, tuning, s)));
			return A3(
				$elm$core$Maybe$map2,
				F2(
					function (loF, hiF) {
						return _Utils_Tuple3(s, loF, hiF);
					}),
				$elm$core$List$minimum(offs),
				$elm$core$List$maximum(offs));
		};
		return A2($elm$core$List$filterMap, forString, strings);
	});
var $author$project$Main$diagonalAnchor = F3(
	function (tuning, scale, root) {
		var lowE = $author$project$Main$anchorOpen(tuning);
		var _v0 = $author$project$Main$boxedOf(scale);
		if (_v0.$ === 10) {
			return A2($elm$core$Basics$modBy, 12, (root + 3) - lowE);
		} else {
			var base = _v0;
			return A2(
				$elm$core$Basics$modBy,
				12,
				(root - $author$project$Main$anchorOffset(base)) - lowE);
		}
	});
var $author$project$Main$rootFret = function (board) {
	var lowE = $author$project$Main$anchorOpen(board.b);
	var _v0 = board.a;
	return $author$project$Main$isDiagonal(board.a) ? A3($author$project$Main$diagonalAnchor, board.b, board.a, board.d) : A2(
		$elm$core$Basics$modBy,
		12,
		(board.d - $author$project$Main$anchorOffset(board.a)) - lowE);
};
var $author$project$Main$boxSpan = F3(
	function (board, b, octave) {
		var shift = $author$project$Main$rootFret(board) + (12 * octave);
		var cells = A3($author$project$Main$deriveBox, board.b, board.a, b);
		return _Utils_Tuple2(
			shift + A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$minimum(
					A2(
						$elm$core$List$map,
						function (_v0) {
							var lo = _v0.b;
							return lo;
						},
						cells))),
			shift + A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$maximum(
					A2(
						$elm$core$List$map,
						function (_v1) {
							var hi = _v1.c;
							return hi;
						},
						cells))));
	});
var $author$project$Main$isMuted = F2(
	function (lit, key) {
		if (lit.$ === 1) {
			return false;
		} else {
			var keys = lit.a;
			return !A2($elm$core$List$member, key, keys);
		}
	});
var $author$project$Main$fretCenterX = function (f) {
	return (f <= 0) ? (($author$project$Main$leftMargin + $author$project$Main$nutWidth) + ($author$project$Main$fretWidth * (f - 0.5))) : (($author$project$Main$leftMargin + $author$project$Main$nutWidth) + ($author$project$Main$fretWidth * (f - 0.5)));
};
var $author$project$Main$polygonVerts = function (positions) {
	var yMid = F2(
		function (sa, sb) {
			return ($author$project$Main$stringY(sa) + $author$project$Main$stringY(sb)) / 2;
		});
	var up = function (_v9) {
		var _v10 = _v9.a;
		var sa = _v10.a;
		var loA = _v10.b;
		var _v11 = _v9.b;
		var sb = _v11.a;
		var loB = _v11.b;
		return _List_fromArray(
			[
				_Utils_Tuple2(
				$author$project$Main$fretCenterX(loB),
				A2(yMid, sa, sb)),
				_Utils_Tuple2(
				$author$project$Main$fretCenterX(loA),
				A2(yMid, sa, sb))
			]);
	};
	var rows = A2(
		$elm$core$List$sortBy,
		function (_v8) {
			var str = _v8.a;
			return str;
		},
		positions);
	var pairs = A3(
		$elm$core$List$map2,
		$elm$core$Tuple$pair,
		rows,
		A2($elm$core$List$drop, 1, rows));
	var pad = $author$project$Main$stringSpacing * 0.55;
	var down = function (_v5) {
		var _v6 = _v5.a;
		var sa = _v6.a;
		var hiA = _v6.c;
		var _v7 = _v5.b;
		var sb = _v7.a;
		var hiB = _v7.c;
		return _List_fromArray(
			[
				_Utils_Tuple2(
				$author$project$Main$fretCenterX(hiA),
				A2(yMid, sa, sb)),
				_Utils_Tuple2(
				$author$project$Main$fretCenterX(hiB),
				A2(yMid, sa, sb))
			]);
	};
	var _v0 = _Utils_Tuple2(
		rows,
		$elm$core$List$reverse(rows));
	if (_v0.a.b && _v0.b.b) {
		var _v1 = _v0.a;
		var _v2 = _v1.a;
		var top = _v2.a;
		var loTop = _v2.b;
		var hiTop = _v2.c;
		var _v3 = _v0.b;
		var _v4 = _v3.a;
		var bottom = _v4.a;
		var loBottom = _v4.b;
		var hiBottom = _v4.c;
		return _Utils_ap(
			_List_fromArray(
				[
					_Utils_Tuple2(
					$author$project$Main$fretCenterX(loTop),
					$author$project$Main$stringY(top) - pad),
					_Utils_Tuple2(
					$author$project$Main$fretCenterX(hiTop),
					$author$project$Main$stringY(top) - pad)
				]),
			_Utils_ap(
				A2($elm$core$List$concatMap, down, pairs),
				_Utils_ap(
					_List_fromArray(
						[
							_Utils_Tuple2(
							$author$project$Main$fretCenterX(hiBottom),
							$author$project$Main$stringY(bottom) + pad),
							_Utils_Tuple2(
							$author$project$Main$fretCenterX(loBottom),
							$author$project$Main$stringY(bottom) + pad)
						]),
					A2(
						$elm$core$List$concatMap,
						up,
						$elm$core$List$reverse(pairs)))));
	} else {
		return _List_Nil;
	}
};
var $author$project$Main$stripeId = F2(
	function (_v0, _v1) {
		var b1 = _v0.a;
		var b2 = _v0.b;
		var m1 = _v1.a;
		var m2 = _v1.b;
		var mark = function (m) {
			return m ? 'm' : '';
		};
		return 'ovlp-' + ($elm$core$String$fromInt(b1) + (mark(m1) + ('-' + ($elm$core$String$fromInt(b2) + mark(m2)))));
	});
var $author$project$Main$stripeRef = F3(
	function (prefix, pair, muting) {
		return 'url(#' + (prefix + (A2($author$project$Main$stripeId, pair, muting) + ')'));
	});
var $author$project$Main$drawOverlapStripe = F4(
	function (board, lit, _v0, octave) {
		var b1 = _v0.a;
		var b2 = _v0.b;
		var fRoot = $author$project$Main$rootFret(board);
		var shift = fRoot + (12 * octave);
		var overlapPositions = A3(
			$elm$core$List$map2,
			F2(
				function (_v3, _v4) {
					var s = _v3.a;
					var lo1 = _v3.b;
					var hi1 = _v3.c;
					var lo2 = _v4.b;
					var hi2 = _v4.c;
					return _Utils_Tuple3(
						s,
						A2($elm$core$Basics$max, lo1, lo2) + shift,
						A2($elm$core$Basics$min, hi1, hi2) + shift);
				}),
			A3($author$project$Main$deriveBox, board.b, board.a, b1),
			A3($author$project$Main$deriveBox, board.b, board.a, b2));
		var hasRealOverlap = A2(
			$elm$core$List$any,
			function (_v2) {
				var lo = _v2.b;
				var hi = _v2.c;
				return _Utils_cmp(hi, lo) > -1;
			},
			overlapPositions);
		var inRange = A2(
			$elm$core$List$any,
			function (_v1) {
				var lo = _v1.b;
				var hi = _v1.c;
				return ((lo >= 0) && (_Utils_cmp(lo, $author$project$Main$numFrets) < 1)) || ((hi >= 0) && (_Utils_cmp(hi, $author$project$Main$numFrets) < 1));
			},
			overlapPositions);
		return (hasRealOverlap && inRange) ? $elm$core$Maybe$Just(
			A2(
				$elm$svg$Svg$polygon,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$points(
						$author$project$Main$pointsAttr(
							$author$project$Main$polygonVerts(overlapPositions))),
						$elm$svg$Svg$Attributes$fill(
						A3(
							$author$project$Main$stripeRef,
							board.an,
							_Utils_Tuple2(b1, b2),
							_Utils_Tuple2(
								A2(
									$author$project$Main$isMuted,
									lit,
									_Utils_Tuple2(b1, octave)),
								A2(
									$author$project$Main$isMuted,
									lit,
									_Utils_Tuple2(b2, octave)))))
					]),
				_List_Nil)) : $elm$core$Maybe$Nothing;
	});
var $author$project$Main$boxFillOpacity = '0.55';
var $author$project$Main$boxFill = F2(
	function (muted, b) {
		return muted ? 'var(--box-off)' : $author$project$Main$boxColor(b);
	});
var $elm$svg$Svg$Attributes$fillOpacity = _VirtualDom_attribute('fill-opacity');
var $author$project$Main$regionShape = F6(
	function (board, key, opacity, muted, b, verts) {
		return (!$author$project$Main$isMono(board)) ? A2(
			$elm$svg$Svg$polygon,
			_List_fromArray(
				[
					$elm$svg$Svg$Attributes$points(
					$author$project$Main$pointsAttr(verts)),
					$elm$svg$Svg$Attributes$fill(
					A2($author$project$Main$boxFill, muted, b)),
					$elm$svg$Svg$Attributes$fillOpacity(opacity)
				]),
			_List_Nil) : (muted ? A2($elm$svg$Svg$g, _List_Nil, _List_Nil) : A4(
			$author$project$Main$hatchClipped,
			board.an + ('clip-' + key),
			_List_fromArray(
				[
					A2(
					$elm$svg$Svg$polygon,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$points(
							$author$project$Main$pointsAttr(verts))
						]),
					_List_Nil)
				]),
			$author$project$Main$bounds(verts),
			b));
	});
var $author$project$Main$drawSolidBox = F4(
	function (board, lit, b, octave) {
		var fRoot = $author$project$Main$rootFret(board);
		var shift = fRoot + (12 * octave);
		var positions = A2(
			$elm$core$List$map,
			function (_v1) {
				var s = _v1.a;
				var lo = _v1.b;
				var hi = _v1.c;
				return _Utils_Tuple3(s, lo + shift, hi + shift);
			},
			A3($author$project$Main$deriveBox, board.b, board.a, b));
		var inRange = A2(
			$elm$core$List$any,
			function (_v0) {
				var lo = _v0.b;
				var hi = _v0.c;
				return ((lo >= 0) && (_Utils_cmp(lo, $author$project$Main$numFrets) < 1)) || ((hi >= 0) && (_Utils_cmp(hi, $author$project$Main$numFrets) < 1));
			},
			positions);
		return inRange ? $elm$core$Maybe$Just(
			A6(
				$author$project$Main$regionShape,
				board,
				'box-' + ($elm$core$String$fromInt(b) + ('_' + $elm$core$String$fromInt(octave))),
				$author$project$Main$boxFillOpacity,
				A2(
					$author$project$Main$isMuted,
					lit,
					_Utils_Tuple2(b, octave)),
				b,
				$author$project$Main$polygonVerts(positions))) : $elm$core$Maybe$Nothing;
	});
var $author$project$Main$drawWrapOverlap = F3(
	function (board, lit, octave) {
		var fRoot = $author$project$Main$rootFret(board);
		var shift1 = fRoot + (12 * (octave + 1));
		var shift5 = fRoot + (12 * octave);
		var overlapPositions = A3(
			$elm$core$List$map2,
			F2(
				function (_v2, _v3) {
					var s = _v2.a;
					var lo5 = _v2.b;
					var hi5 = _v2.c;
					var lo1 = _v3.b;
					var hi1 = _v3.c;
					return _Utils_Tuple3(
						s,
						A2($elm$core$Basics$max, lo5 + shift5, lo1 + shift1),
						A2($elm$core$Basics$min, hi5 + shift5, hi1 + shift1));
				}),
			A3($author$project$Main$deriveBox, board.b, board.a, 5),
			A3($author$project$Main$deriveBox, board.b, board.a, 1));
		var hasRealOverlap = A2(
			$elm$core$List$any,
			function (_v1) {
				var lo = _v1.b;
				var hi = _v1.c;
				return _Utils_cmp(hi, lo) > -1;
			},
			overlapPositions);
		var inRange = A2(
			$elm$core$List$any,
			function (_v0) {
				var lo = _v0.b;
				var hi = _v0.c;
				return ((lo >= 0) && (_Utils_cmp(lo, $author$project$Main$numFrets) < 1)) || ((hi >= 0) && (_Utils_cmp(hi, $author$project$Main$numFrets) < 1));
			},
			overlapPositions);
		return (hasRealOverlap && inRange) ? $elm$core$Maybe$Just(
			A2(
				$elm$svg$Svg$polygon,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$points(
						$author$project$Main$pointsAttr(
							$author$project$Main$polygonVerts(overlapPositions))),
						$elm$svg$Svg$Attributes$fill(
						A3(
							$author$project$Main$stripeRef,
							board.an,
							_Utils_Tuple2(5, 1),
							_Utils_Tuple2(
								A2(
									$author$project$Main$isMuted,
									lit,
									_Utils_Tuple2(5, octave)),
								A2(
									$author$project$Main$isMuted,
									lit,
									_Utils_Tuple2(1, octave + 1)))))
					]),
				_List_Nil)) : $elm$core$Maybe$Nothing;
	});
var $author$project$Main$focusOverlap = F2(
	function (_v0, _v1) {
		var flo = _v0.a;
		var fhi = _v0.b;
		var lo = _v1.a;
		var hi = _v1.b;
		return A2(
			$elm$core$Basics$max,
			0,
			(A2($elm$core$Basics$min, hi, fhi) - A2($elm$core$Basics$max, lo, flo)) + 1);
	});
var $author$project$Main$focusedShapes = F2(
	function (focus, spans) {
		if (focus.$ === 1) {
			return $elm$core$Maybe$Nothing;
		} else {
			var win = focus.a;
			var scored = A2(
				$elm$core$List$map,
				function (_v2) {
					var key = _v2.a;
					var span = _v2.b;
					return _Utils_Tuple2(
						key,
						A2($author$project$Main$focusOverlap, win, span));
				},
				spans);
			var best = A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$maximum(
					A2($elm$core$List$map, $elm$core$Tuple$second, scored)));
			return $elm$core$Maybe$Just(
				(best <= 0) ? _List_Nil : A2(
					$elm$core$List$map,
					$elm$core$Tuple$first,
					A2(
						$elm$core$List$filter,
						function (_v1) {
							var n = _v1.b;
							return _Utils_eq(n, best);
						},
						scored)));
		}
	});
var $author$project$Main$drawBoxRegionsBoxes = function (board) {
	var octaves = _List_fromArray(
		[-2, -1, 0, 1, 2]);
	var lit = A2(
		$author$project$Main$focusedShapes,
		board.v,
		A2(
			$elm$core$List$concatMap,
			function (b) {
				return A2(
					$elm$core$List$map,
					function (o) {
						return _Utils_Tuple2(
							_Utils_Tuple2(b, o),
							A3($author$project$Main$boxSpan, board, b, o));
					},
					octaves);
			},
			_List_fromArray(
				[1, 2, 3, 4, 5])));
	var overlaps = A2(
		$elm$core$List$concatMap,
		function (pair) {
			return A2(
				$elm$core$List$filterMap,
				A3($author$project$Main$drawOverlapStripe, board, lit, pair),
				octaves);
		},
		_List_fromArray(
			[
				_Utils_Tuple2(1, 2),
				_Utils_Tuple2(2, 3),
				_Utils_Tuple2(3, 4),
				_Utils_Tuple2(4, 5)
			]));
	var solids = A2(
		$elm$core$List$concatMap,
		function (b) {
			return A2(
				$elm$core$List$filterMap,
				A3($author$project$Main$drawSolidBox, board, lit, b),
				octaves);
		},
		_List_fromArray(
			[1, 2, 3, 4, 5]));
	var wrapOverlaps = A2(
		$elm$core$List$filterMap,
		A2($author$project$Main$drawWrapOverlap, board, lit),
		octaves);
	return $author$project$Main$isMono(board) ? solids : _Utils_ap(
		solids,
		_Utils_ap(overlaps, wrapOverlaps));
};
var $author$project$Main$diagonalOctaves = function (shape) {
	var pair = ((shape.ar - 1) / 2) | 0;
	return A2(
		$elm$core$List$range,
		-2,
		2 + ((((2 * A2($elm$core$Basics$max, 0, pair - 2)) + 11) / 12) | 0));
};
var $author$project$Main$diagonalPairOffset = function (k) {
	return (k >= 2) ? ((-2) * (k - 2)) : ((k === 1) ? 2 : 5);
};
var $author$project$Main$rotateFrom = F2(
	function (i, notes) {
		return _Utils_ap(
			A2($elm$core$List$drop, i, notes),
			A2(
				$elm$core$List$map,
				$elm$core$Basics$add(12),
				A2($elm$core$List$take, i, notes)));
	});
var $author$project$Main$compactStart = F2(
	function (count, notes) {
		return A2(
			$elm$core$Maybe$withDefault,
			0,
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$second,
				$elm$core$List$minimum(
					A2(
						$elm$core$List$map,
						function (i) {
							var run = A2(
								$elm$core$List$take,
								count,
								A2($author$project$Main$rotateFrom, i, notes));
							return _Utils_Tuple2(
								function (hi) {
									return hi - A2(
										$elm$core$Maybe$withDefault,
										0,
										$elm$core$List$minimum(run));
								}(
									A2(
										$elm$core$Maybe$withDefault,
										0,
										$elm$core$List$maximum(run))),
								i);
						},
						A2(
							$elm$core$List$range,
							0,
							$elm$core$List$length(notes) - 1)))));
	});
var $author$project$Main$splitDiagonalPatterns = function (scale) {
	var sorted = $elm$core$List$sort(
		$author$project$Main$anchorScaleSet(scale));
	var half = (($elm$core$List$length(sorted) + 1) / 2) | 0;
	var rotated = ($elm$core$List$length(sorted) === 5) ? A2(
		$author$project$Main$rotateFrom,
		A2($author$project$Main$compactStart, half, sorted),
		sorted) : sorted;
	var high = A2($elm$core$List$drop, half, rotated);
	var low = A2($elm$core$List$take, half, rotated);
	var down = function (n) {
		return $elm$core$List$map(
			function (i) {
				return i - n;
			});
	};
	return _Utils_Tuple2(
		_Utils_Tuple2(
			low,
			A2(down, 5, high)),
		_Utils_Tuple2(
			A2(down, 12, high),
			A2(down, 5, low)));
};
var $author$project$Main$diagonalPatterns = function (scale) {
	var _v0 = $author$project$Main$boxedOf(scale);
	if (_v0.$ === 10) {
		return _Utils_Tuple2(
			_Utils_Tuple2(
				_List_fromArray(
					[0, 2, 3, 4]),
				_List_fromArray(
					[2, 4])),
			_Utils_Tuple2(
				_List_fromArray(
					[-5, -3]),
				_List_fromArray(
					[-5, -3, -2, -1])));
	} else {
		var base = _v0;
		return $author$project$Main$splitDiagonalPatterns(base);
	}
};
var $author$project$Main$diagonalShapesFor = F2(
	function (n, scale) {
		var shapeFor = F3(
			function (color, _v1, k) {
				var lowerRels = _v1.a;
				var upperRels = _v1.b;
				var offset = $author$project$Main$diagonalPairOffset(k);
				var lower = (2 * k) + 2;
				return {
					bi: color,
					aH: lower,
					a4: (_Utils_cmp(lower, n) < 1) ? A2(
						$elm$core$List$map,
						$elm$core$Basics$add(offset),
						lowerRels) : _List_Nil,
					ar: (2 * k) + 1,
					bf: A2(
						$elm$core$List$map,
						$elm$core$Basics$add(offset),
						upperRels)
				};
			});
		var pairs = $elm$core$List$reverse(
			A2($elm$core$List$range, 0, (((n + 1) / 2) | 0) - 1));
		var _v0 = $author$project$Main$diagonalPatterns(scale);
		var pattern1 = _v0.a;
		var pattern2 = _v0.b;
		return _Utils_ap(
			A2(
				$elm$core$List$map,
				A2(shapeFor, 1, pattern1),
				pairs),
			A2(
				$elm$core$List$map,
				A2(shapeFor, 2, pattern2),
				pairs));
	});
var $author$project$Main$stringDelta = F2(
	function (tuning, s) {
		var d = A2(
			$elm$core$Basics$modBy,
			12,
			$author$project$Main$referenceOpen(s) - A2($author$project$Main$openString, tuning, s));
		return (d > 6) ? (d - 12) : d;
	});
var $author$project$Main$boxShift = F2(
	function (tuning, s) {
		return A2($author$project$Main$stringDelta, tuning, s) - A2(
			$author$project$Main$stringDelta,
			tuning,
			$author$project$Main$anchorString(tuning));
	});
var $author$project$Main$relsSpan = F2(
	function (shift, rels) {
		return A3(
			$elm$core$Maybe$map2,
			F2(
				function (lo, hi) {
					return _Utils_Tuple2(shift + lo, shift + hi);
				}),
			$elm$core$List$minimum(rels),
			$elm$core$List$maximum(rels));
	});
var $author$project$Main$diagonalSpan = F5(
	function (tuning, scale, root, shape, octave) {
		var shift = A3($author$project$Main$diagonalAnchor, tuning, scale, root) + (12 * octave);
		var ends = F2(
			function (rels, string) {
				return A2(
					$author$project$Main$relsSpan,
					shift + A2($author$project$Main$boxShift, tuning, string),
					rels);
			});
		var spans = A2(
			$elm$core$List$filterMap,
			$elm$core$Basics$identity,
			_List_fromArray(
				[
					A2(ends, shape.a4, shape.aH),
					A2(ends, shape.bf, shape.ar)
				]));
		return _Utils_Tuple2(
			A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$minimum(
					A2($elm$core$List$map, $elm$core$Tuple$first, spans))),
			A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$maximum(
					A2($elm$core$List$map, $elm$core$Tuple$second, spans))));
	});
var $author$project$Main$drawDiagonalShape = F6(
	function (tuning, scale, root, paint, shape, octave) {
		var yMid = ($author$project$Main$stringY(shape.aH) + $author$project$Main$stringY(shape.ar)) / 2;
		var shift = A3($author$project$Main$diagonalAnchor, tuning, scale, root) + (12 * octave);
		var upperSpan = A2(
			$author$project$Main$relsSpan,
			shift + A2($author$project$Main$boxShift, tuning, shape.ar),
			shape.bf);
		var pad = $author$project$Main$stringSpacing * 0.55;
		var yUpTop = $author$project$Main$stringY(shape.ar) - pad;
		var lowerSpan = A2(
			$author$project$Main$relsSpan,
			shift + A2($author$project$Main$boxShift, tuning, shape.aH),
			shape.a4);
		var verts = function () {
			var _v1 = _Utils_Tuple2(lowerSpan, upperSpan);
			_v1$2:
			while (true) {
				if (!_v1.a.$) {
					if (!_v1.b.$) {
						var _v2 = _v1.a.a;
						var loL = _v2.a;
						var hiL = _v2.b;
						var _v3 = _v1.b.a;
						var loU = _v3.a;
						var hiU = _v3.b;
						var yLoBot = $author$project$Main$stringY(shape.aH) + pad;
						return _List_fromArray(
							[
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(loL),
								yLoBot),
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(hiL),
								yLoBot),
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(hiL),
								yMid),
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(hiU),
								yMid),
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(hiU),
								yUpTop),
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(loU),
								yUpTop),
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(loU),
								yMid),
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(loL),
								yMid)
							]);
					} else {
						break _v1$2;
					}
				} else {
					if (!_v1.b.$) {
						var _v4 = _v1.a;
						var _v5 = _v1.b.a;
						var loU = _v5.a;
						var hiU = _v5.b;
						var yUpBot = $author$project$Main$stringY(shape.ar) + pad;
						return _List_fromArray(
							[
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(loU),
								yUpTop),
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(hiU),
								yUpTop),
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(hiU),
								yUpBot),
								_Utils_Tuple2(
								$author$project$Main$fretCenterX(loU),
								yUpBot)
							]);
					} else {
						break _v1$2;
					}
				}
			}
			return _List_Nil;
		}();
		var inRange = A2(
			$elm$core$List$any,
			function (_v0) {
				var lo = _v0.a;
				var hi = _v0.b;
				return ((lo >= 0) && (_Utils_cmp(lo, $author$project$Main$numFrets) < 1)) || ((hi >= 0) && (_Utils_cmp(hi, $author$project$Main$numFrets) < 1));
			},
			A2(
				$elm$core$List$filterMap,
				$elm$core$Basics$identity,
				_List_fromArray(
					[lowerSpan, upperSpan])));
		return (inRange && (!$elm$core$List$isEmpty(verts))) ? $elm$core$Maybe$Just(
			paint(verts)) : $elm$core$Maybe$Nothing;
	});
var $author$project$Main$drawDiagonalRegions = function (board) {
	var shapes = A2(
		$author$project$Main$diagonalShapesFor,
		$author$project$Main$stringCount(board.b),
		board.a);
	var instances = A2(
		$elm$core$List$concatMap,
		function (_v2) {
			var i = _v2.a;
			var shape = _v2.b;
			return A2(
				$elm$core$List$map,
				function (o) {
					return _Utils_Tuple3(
						_Utils_Tuple2(i, o),
						shape,
						o);
				},
				$author$project$Main$diagonalOctaves(shape));
		},
		A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, shapes));
	var lit = A2(
		$author$project$Main$focusedShapes,
		board.v,
		A2(
			$elm$core$List$map,
			function (_v1) {
				var key = _v1.a;
				var shape = _v1.b;
				var o = _v1.c;
				return _Utils_Tuple2(
					key,
					A5($author$project$Main$diagonalSpan, board.b, board.a, board.d, shape, o));
			},
			instances));
	return A2(
		$elm$core$List$filterMap,
		function (_v0) {
			var key = _v0.a;
			var shape = _v0.b;
			var o = _v0.c;
			return A6(
				$author$project$Main$drawDiagonalShape,
				board.b,
				board.a,
				board.d,
				A5(
					$author$project$Main$regionShape,
					board,
					'diag-' + ($elm$core$String$fromInt(key.a) + ('_' + $elm$core$String$fromInt(o))),
					'0.45',
					A2($author$project$Main$isMuted, lit, key),
					shape.bi),
				shape,
				o);
		},
		instances);
};
var $author$project$Main$stringSetTops = F2(
	function (n, set) {
		if (!set.$) {
			return A2($elm$core$List$range, 1, n - 2);
		} else {
			var t = set.a;
			return ((t >= 1) && (_Utils_cmp(t, n - 2) < 1)) ? _List_fromArray(
				[t]) : _List_Nil;
		}
	});
var $author$project$Main$triadSetRadius = F2(
	function (strings, top) {
		var step = (strings >= 7) ? 3.75 : 5;
		var size = A2(
			$elm$core$Maybe$withDefault,
			1,
			$elm$core$List$head(
				A2(
					$elm$core$List$drop,
					A2($elm$core$Basics$modBy, 5, top - 1),
					_List_fromArray(
						[2, 0, 3, 1, 4]))));
		return 20 + (step * size);
	});
var $author$project$Main$triadsOnStringSet = F4(
	function (tuning, scale, root, top) {
		var pitch = F2(
			function (s, f) {
				return A2($author$project$Main$openAbs, tuning, s) + f;
			});
		var degrees = $elm$core$List$sort(
			$author$project$Main$scaleIntervals(scale));
		var degreeOf = F2(
			function (s, f) {
				return A2(
					$elm$core$Maybe$map,
					$elm$core$Tuple$first,
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (_v0) {
								var d = _v0.b;
								return _Utils_eq(
									A2(
										$elm$core$Basics$modBy,
										12,
										A3($author$project$Main$noteAt, tuning, s, f) - root),
									d);
							},
							A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, degrees))));
			});
		var degreeAt = function (k) {
			return A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$head(
					A2(
						$elm$core$List$drop,
						A2(
							$elm$core$Basics$modBy,
							$elm$core$List$length(degrees),
							k),
						degrees)));
		};
		var degreeAbove = F3(
			function (s, deg, p) {
				return $elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (f) {
							return _Utils_eq(
								A2(
									$elm$core$Basics$modBy,
									12,
									A3($author$project$Main$noteAt, tuning, s, f) - root),
								deg) && ((_Utils_cmp(
								A2(pitch, s, f),
								p) > 0) && (_Utils_cmp(
								A2(pitch, s, f),
								p + 12) < 0));
						},
						A2($elm$core$List$range, 0, $author$project$Main$numFrets)));
			});
		var voicingFrom = F2(
			function (inv, low) {
				return A2(
					$elm$core$Maybe$andThen,
					function (mid) {
						return A2(
							$elm$core$Maybe$map,
							function (high) {
								return {
									aw: inv,
									q: _List_fromArray(
										[
											_Utils_Tuple2(top, high),
											_Utils_Tuple2(top + 1, mid),
											_Utils_Tuple2(top + 2, low)
										]),
									ba: A2(
										$author$project$Main$triadSetRadius,
										$author$project$Main$stringCount(tuning),
										top)
								};
							},
							A3(
								degreeAbove,
								top,
								degreeAt(inv + 2),
								A2(pitch, top + 1, mid)));
					},
					A3(
						degreeAbove,
						top + 1,
						degreeAt(inv + 1),
						A2(pitch, top + 2, low)));
			});
		return A2(
			$elm$core$List$filterMap,
			function (low) {
				return A2(
					$elm$core$Maybe$andThen,
					function (inv) {
						return A2(voicingFrom, inv, low);
					},
					A2(degreeOf, top + 2, low));
			},
			A2($elm$core$List$range, 0, $author$project$Main$numFrets));
	});
var $author$project$Main$triadVoicingsFor = F4(
	function (tuning, scale, root, set) {
		return A2(
			$elm$core$List$concatMap,
			A3($author$project$Main$triadsOnStringSet, tuning, scale, root),
			A2(
				$author$project$Main$stringSetTops,
				$author$project$Main$stringCount(tuning),
				set));
	});
var $author$project$Main$drawTriadLassos = function (board) {
	return A3(
		$author$project$Main$drawLassos,
		board,
		false,
		A4($author$project$Main$triadVoicingsFor, board.b, board.a, board.d, board.z));
};
var $author$project$Main$powerVoicings = F3(
	function (tuning, scale, root) {
		var reachable = function (notes) {
			var frets = A2($elm$core$List$map, $elm$core$Tuple$second, notes);
			var fretted = A2(
				$elm$core$List$filter,
				$elm$core$Basics$lt(0),
				frets);
			return A2(
				$elm$core$List$all,
				function (f) {
					return (f >= 0) && (_Utils_cmp(f, $author$project$Main$numFrets) < 1);
				},
				frets) && (A2(
				$elm$core$Maybe$withDefault,
				0,
				A3(
					$elm$core$Maybe$map2,
					$elm$core$Basics$sub,
					$elm$core$List$maximum(fretted),
					$elm$core$List$minimum(fretted))) <= 4);
		};
		var n = $author$project$Main$stringCount(tuning);
		var grip = $author$project$Main$powerGrip(scale);
		var placed = F2(
			function (bass, f) {
				return A2(
					$elm$core$List$map,
					function (_v0) {
						var up = _v0.a;
						var semis = _v0.b;
						var s = bass - up;
						return _Utils_Tuple2(
							s,
							((A2($author$project$Main$openAbs, tuning, bass) + f) + semis) - A2($author$project$Main$openAbs, tuning, s));
					},
					grip.q);
			});
		var onString = function (bass) {
			return A2(
				$elm$core$List$map,
				function (notes) {
					return {
						aw: A2($author$project$Main$powerColor, tuning, bass),
						q: notes,
						ba: A2(
							$author$project$Main$triadSetRadius,
							n,
							bass - $author$project$Main$gripHeight(grip))
					};
				},
				A2(
					$elm$core$List$filter,
					reachable,
					A2(
						$elm$core$List$map,
						placed(bass),
						A2(
							$elm$core$List$filter,
							function (f) {
								return _Utils_eq(
									A2(
										$elm$core$Basics$modBy,
										12,
										A3($author$project$Main$noteAt, tuning, bass, f) - root),
									grip.ab);
							},
							A2($elm$core$List$range, 0, $author$project$Main$numFrets)))));
		};
		return A2(
			$elm$core$List$concatMap,
			onString,
			A2($author$project$Main$powerBassStrings, tuning, scale));
	});
var $author$project$Main$drawScaleRegions = function (board) {
	return $author$project$Main$isChromatic(board.a) ? _List_Nil : ($author$project$Main$isTriad(board.a) ? $author$project$Main$drawTriadLassos(board) : ($author$project$Main$isCagedChord(board.a) ? A3(
		$author$project$Main$drawLassos,
		board,
		true,
		A3($author$project$Main$cagedVoicings, board.b, board.a, board.d)) : ($author$project$Main$isPowerChord(board.a) ? A3(
		$author$project$Main$drawLassos,
		board,
		false,
		A3($author$project$Main$powerVoicings, board.b, board.a, board.d)) : ((board.s === 2) ? _List_Nil : ($author$project$Main$isDiagonal(board.a) ? $author$project$Main$drawDiagonalRegions(board) : ($author$project$Main$isPlain(board.a) ? _List_Nil : $author$project$Main$drawBoxRegionsBoxes(board)))))));
};
var $author$project$Main$drawBoxRegions = function (board) {
	var _v0 = board.af;
	if (!_v0.$) {
		var dc = _v0.a;
		return A3(
			$author$project$Main$drawLassos,
			board,
			true,
			A3($author$project$Main$cagedVoicings, board.b, dc.a8, dc.d));
	} else {
		return $author$project$Main$drawScaleRegions(board);
	}
};
var $elm$svg$Svg$defs = $elm$svg$Svg$trustedNode('defs');
var $author$project$Main$fifthsStep = F2(
	function (tuning, s) {
		var o = A2(
			$elm$core$Basics$modBy,
			12,
			(A2($author$project$Main$openString, tuning, s + 1) + 5) - A2($author$project$Main$openString, tuning, s));
		return (o > 6) ? (o - 12) : o;
	});
var $elm$svg$Svg$Attributes$gradientUnits = _VirtualDom_attribute('gradientUnits');
var $author$project$Main$laddersFit = function (tuning) {
	return A2(
		$elm$core$List$all,
		function (s) {
			return $elm$core$Basics$abs(
				A2($author$project$Main$fifthsStep, tuning, s)) <= 1;
		},
		A2(
			$elm$core$List$range,
			1,
			$author$project$Main$stringCount(tuning) - 2));
};
var $elm$svg$Svg$linearGradient = $elm$svg$Svg$trustedNode('linearGradient');
var $elm$svg$Svg$Attributes$offset = _VirtualDom_attribute('offset');
var $author$project$Main$pitchColor = function (n) {
	return 'var(--pc-' + ($elm$core$String$fromInt(
		A2($elm$core$Basics$modBy, 12, n)) + ')');
};
var $elm$svg$Svg$stop = $elm$svg$Svg$trustedNode('stop');
var $author$project$Main$drawFifthsLadders = function (board) {
	var stop = F2(
		function (offset, n) {
			return A2(
				$elm$svg$Svg$stop,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$offset(offset),
						$elm$svg$Svg$Attributes$style(
						'stop-color: ' + $author$project$Main$pitchColor(n))
					]),
				_List_Nil);
		});
	var rung = F2(
		function (s, f) {
			var g = f + A2($author$project$Main$fifthsStep, board.b, s);
			return ((g < 0) || (_Utils_cmp(g, $author$project$Main$numFrets) > 0)) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(
				_Utils_Tuple3(s, f, g));
		});
	var rungs = A2(
		$elm$core$List$concatMap,
		function (s) {
			return A2(
				$elm$core$List$filterMap,
				rung(s),
				A2($elm$core$List$range, 0, $author$project$Main$numFrets));
		},
		A2(
			$elm$core$List$range,
			1,
			$author$project$Main$stringCount(board.b) - 1));
	var gradId = function (_v0) {
		var s = _v0.a;
		var f = _v0.b;
		return board.an + ('ladder-' + ($elm$core$String$fromInt(s) + ('-' + $elm$core$String$fromInt(f))));
	};
	var gradient = function (r) {
		var s = r.a;
		var f = r.b;
		var g = r.c;
		return A2(
			$elm$svg$Svg$linearGradient,
			_List_fromArray(
				[
					$elm$svg$Svg$Attributes$id(
					gradId(r)),
					$elm$svg$Svg$Attributes$gradientUnits('userSpaceOnUse'),
					$elm$svg$Svg$Attributes$x1(
					$elm$core$String$fromFloat(
						$author$project$Main$noteX(f))),
					$elm$svg$Svg$Attributes$y1(
					$elm$core$String$fromFloat(
						$author$project$Main$stringY(s + 1))),
					$elm$svg$Svg$Attributes$x2(
					$elm$core$String$fromFloat(
						$author$project$Main$noteX(g))),
					$elm$svg$Svg$Attributes$y2(
					$elm$core$String$fromFloat(
						$author$project$Main$stringY(s)))
				]),
			_List_fromArray(
				[
					A2(
					stop,
					'0',
					A3($author$project$Main$noteAt, board.b, s + 1, f)),
					A2(
					stop,
					'1',
					A3($author$project$Main$noteAt, board.b, s, g))
				]));
	};
	var line = function (r) {
		var s = r.a;
		var f = r.b;
		var g = r.c;
		return A2(
			$elm$svg$Svg$line,
			_List_fromArray(
				[
					$elm$svg$Svg$Attributes$x1(
					$elm$core$String$fromFloat(
						$author$project$Main$noteX(f))),
					$elm$svg$Svg$Attributes$y1(
					$elm$core$String$fromFloat(
						$author$project$Main$stringY(s + 1))),
					$elm$svg$Svg$Attributes$x2(
					$elm$core$String$fromFloat(
						$author$project$Main$noteX(g))),
					$elm$svg$Svg$Attributes$y2(
					$elm$core$String$fromFloat(
						$author$project$Main$stringY(s))),
					$elm$svg$Svg$Attributes$stroke(
					$author$project$Main$hueless(board) ? 'var(--note-bd)' : ('url(#' + (gradId(r) + ')'))),
					$elm$svg$Svg$Attributes$strokeWidth('6'),
					$elm$svg$Svg$Attributes$strokeLinecap('round')
				]),
			_List_Nil);
	};
	return ((_Utils_eq(board.a, $author$project$Main$ChromaticMinor) || _Utils_eq(board.a, $author$project$Main$ChromaticMajor)) && $author$project$Main$laddersFit(board.b)) ? _Utils_ap(
		$author$project$Main$hueless(board) ? _List_Nil : _List_fromArray(
			[
				A2(
				$elm$svg$Svg$defs,
				_List_Nil,
				A2($elm$core$List$map, gradient, rungs))
			]),
		A2($elm$core$List$map, line, rungs)) : _List_Nil;
};
var $author$project$Main$fretboardHeight = function (n) {
	return $author$project$Main$stringSpacing * A2($elm$core$Basics$max, 1, n - 1);
};
var $author$project$Main$drawFretLines = function (strings) {
	var top = $author$project$Main$topMargin - 4;
	var bot = ($author$project$Main$topMargin + $author$project$Main$fretboardHeight(strings)) + 4;
	var fretLine = function (f) {
		return A2(
			$elm$svg$Svg$line,
			_List_fromArray(
				[
					$elm$svg$Svg$Attributes$x1(
					$elm$core$String$fromFloat(
						$author$project$Main$fretLineX(f))),
					$elm$svg$Svg$Attributes$x2(
					$elm$core$String$fromFloat(
						$author$project$Main$fretLineX(f))),
					$elm$svg$Svg$Attributes$y1(
					$elm$core$String$fromFloat(top)),
					$elm$svg$Svg$Attributes$y2(
					$elm$core$String$fromFloat(bot)),
					$elm$svg$Svg$Attributes$stroke('var(--fret-line)'),
					$elm$svg$Svg$Attributes$strokeWidth('1.3')
				]),
			_List_Nil);
	};
	var nut = A2(
		$elm$svg$Svg$line,
		_List_fromArray(
			[
				$elm$svg$Svg$Attributes$x1(
				$elm$core$String$fromFloat($author$project$Main$leftMargin + $author$project$Main$nutWidth)),
				$elm$svg$Svg$Attributes$x2(
				$elm$core$String$fromFloat($author$project$Main$leftMargin + $author$project$Main$nutWidth)),
				$elm$svg$Svg$Attributes$y1(
				$elm$core$String$fromFloat(top)),
				$elm$svg$Svg$Attributes$y2(
				$elm$core$String$fromFloat(bot)),
				$elm$svg$Svg$Attributes$stroke('var(--nut)'),
				$elm$svg$Svg$Attributes$strokeWidth('5'),
				$elm$svg$Svg$Attributes$strokeLinecap('round')
			]),
		_List_Nil);
	return A2(
		$elm$core$List$cons,
		nut,
		A2(
			$elm$core$List$map,
			fretLine,
			A2($elm$core$List$range, 1, $author$project$Main$numFrets)));
};
var $author$project$Main$drawFretMarkers = function (strings) {
	var singles = _List_fromArray(
		[3, 5, 7, 9, 15, 17, 19, 21]);
	var midY = $author$project$Main$topMargin + ($author$project$Main$fretboardHeight(strings) / 2);
	var gap = A2(
		$elm$core$Basics$min,
		$author$project$Main$stringSpacing,
		$author$project$Main$fretboardHeight(strings) / 4);
	var doubles = _List_fromArray(
		[12]);
	var dot = F2(
		function (f, dy) {
			return A2(
				$elm$svg$Svg$circle,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$cx(
						$elm$core$String$fromFloat(
							$author$project$Main$noteX(f))),
						$elm$svg$Svg$Attributes$cy(
						$elm$core$String$fromFloat(midY + dy)),
						$elm$svg$Svg$Attributes$r('5'),
						$elm$svg$Svg$Attributes$fill('var(--inlay-board)')
					]),
				_List_Nil);
		});
	return _Utils_ap(
		A2(
			$elm$core$List$map,
			function (f) {
				return A2(dot, f, 0);
			},
			singles),
		A2(
			$elm$core$List$concatMap,
			function (f) {
				return _List_fromArray(
					[
						A2(dot, f, -gap),
						A2(dot, f, gap)
					]);
			},
			doubles));
};
var $elm$svg$Svg$Attributes$fontFamily = _VirtualDom_attribute('font-family');
var $elm$svg$Svg$Attributes$fontSize = _VirtualDom_attribute('font-size');
var $author$project$Main$svgFont = '-apple-system, system-ui, \u0022Segoe UI\u0022, Helvetica, Arial, sans-serif';
var $elm$svg$Svg$text = $elm$virtual_dom$VirtualDom$text;
var $elm$svg$Svg$Attributes$textAnchor = _VirtualDom_attribute('text-anchor');
var $elm$svg$Svg$text_ = $elm$svg$Svg$trustedNode('text');
var $author$project$Main$drawFretNumbers = function (strings) {
	var y = ($author$project$Main$topMargin + $author$project$Main$fretboardHeight(strings)) + 38;
	var highlighted = _List_fromArray(
		[3, 5, 7, 9, 12, 15, 17, 19, 21]);
	var labelFor = function (f) {
		var txt = (!f) ? 'Open' : $elm$core$String$fromInt(f);
		var openTriangle = (!f) ? _List_fromArray(
			[
				A2(
				$elm$svg$Svg$polygon,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$points(
						$elm$core$String$fromFloat(
							$author$project$Main$noteX(f) - 5) + (',' + ($elm$core$String$fromFloat(y - 18) + (' ' + ($elm$core$String$fromFloat(
							$author$project$Main$noteX(f) + 5) + (',' + ($elm$core$String$fromFloat(y - 18) + (' ' + ($elm$core$String$fromFloat(
							$author$project$Main$noteX(f)) + (',' + $elm$core$String$fromFloat(y - 24))))))))))),
						$elm$svg$Svg$Attributes$fill('var(--triangle)')
					]),
				_List_Nil)
			]) : _List_Nil;
		var lbl = A2(
			$elm$svg$Svg$text_,
			_List_fromArray(
				[
					$elm$svg$Svg$Attributes$x(
					$elm$core$String$fromFloat(
						$author$project$Main$noteX(f))),
					$elm$svg$Svg$Attributes$y(
					$elm$core$String$fromFloat(y)),
					$elm$svg$Svg$Attributes$textAnchor('middle'),
					$elm$svg$Svg$Attributes$fontSize('13'),
					$elm$svg$Svg$Attributes$fontFamily($author$project$Main$svgFont),
					$elm$svg$Svg$Attributes$fill('var(--fret-num)')
				]),
			_List_fromArray(
				[
					$elm$svg$Svg$text(txt)
				]));
		var isHi = A2($elm$core$List$member, f, highlighted);
		var bg = isHi ? _List_fromArray(
			[
				A2(
				$elm$svg$Svg$rect,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$x(
						$elm$core$String$fromFloat(
							$author$project$Main$noteX(f) - 13)),
						$elm$svg$Svg$Attributes$y(
						$elm$core$String$fromFloat(y - 14)),
						$elm$svg$Svg$Attributes$width('26'),
						$elm$svg$Svg$Attributes$height('19'),
						$elm$svg$Svg$Attributes$rx('3'),
						$elm$svg$Svg$Attributes$fill('var(--fret-num-bg)')
					]),
				_List_Nil)
			]) : _List_Nil;
		return _Utils_ap(
			bg,
			_Utils_ap(
				openTriangle,
				_List_fromArray(
					[lbl])));
	};
	return A2(
		$elm$core$List$concatMap,
		labelFor,
		A2($elm$core$List$range, 0, $author$project$Main$numFrets));
};
var $author$project$Main$FretClicked = F4(
	function (a, b, c, d) {
		return {$: 27, a: a, b: b, c: c, d: d};
	});
var $author$project$Main$drawHitAreas = function (board) {
	var cell = F2(
		function (s, f) {
			var _v0 = (!f) ? _Utils_Tuple2($author$project$Main$leftMargin, $author$project$Main$leftMargin + $author$project$Main$nutWidth) : _Utils_Tuple2(
				$author$project$Main$fretLineX(f - 1),
				$author$project$Main$fretLineX(f));
			var x0 = _v0.a;
			var x1 = _v0.b;
			return A2(
				$elm$svg$Svg$rect,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$x(
						$elm$core$String$fromFloat(x0)),
						$elm$svg$Svg$Attributes$y(
						$elm$core$String$fromFloat(
							$author$project$Main$stringY(s) - ($author$project$Main$stringSpacing / 2))),
						$elm$svg$Svg$Attributes$width(
						$elm$core$String$fromFloat(x1 - x0)),
						$elm$svg$Svg$Attributes$height(
						$elm$core$String$fromFloat($author$project$Main$stringSpacing)),
						$elm$svg$Svg$Attributes$fill('transparent'),
						$elm$svg$Svg$Attributes$style('cursor: pointer'),
						A2(
						$elm$html$Html$Events$on,
						'click',
						A2(
							$elm$json$Json$Decode$map,
							A3($author$project$Main$FretClicked, board.bE, s, f),
							A2($elm$json$Json$Decode$field, 'shiftKey', $elm$json$Json$Decode$bool)))
					]),
				_List_Nil);
		});
	return A2(
		$elm$core$List$concatMap,
		function (s) {
			return A2(
				$elm$core$List$map,
				cell(s),
				A2($elm$core$List$range, 0, $author$project$Main$numFrets));
		},
		A2(
			$elm$core$List$range,
			1,
			$author$project$Main$stringCount(board.b)));
};
var $author$project$Main$drawInlayDots = function (strings) {
	var y = ($author$project$Main$topMargin + $author$project$Main$fretboardHeight(strings)) + 60;
	var singles = _List_fromArray(
		[3, 5, 7, 9, 15, 17, 19, 21]);
	var doubles = _List_fromArray(
		[12]);
	var dot = F2(
		function (f, dx) {
			return A2(
				$elm$svg$Svg$circle,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$cx(
						$elm$core$String$fromFloat(
							$author$project$Main$noteX(f) + dx)),
						$elm$svg$Svg$Attributes$cy(
						$elm$core$String$fromFloat(y)),
						$elm$svg$Svg$Attributes$r('5'),
						$elm$svg$Svg$Attributes$fill('var(--inlay-below)')
					]),
				_List_Nil);
		});
	return _Utils_ap(
		A2(
			$elm$core$List$map,
			function (f) {
				return A2(dot, f, 0);
			},
			singles),
		A2(
			$elm$core$List$concatMap,
			function (f) {
				return _List_fromArray(
					[
						A2(dot, f, -7),
						A2(dot, f, 7)
					]);
			},
			doubles));
};
var $elm$svg$Svg$Attributes$strokeDasharray = _VirtualDom_attribute('stroke-dasharray');
var $elm$svg$Svg$Attributes$strokeOpacity = _VirtualDom_attribute('stroke-opacity');
var $author$project$Main$chromaticMarker = F4(
	function (role, cx, cy, fill) {
		var ring = function (extra) {
			return A2(
				$elm$svg$Svg$circle,
				_Utils_ap(
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$cx(
							$elm$core$String$fromFloat(cx)),
							$elm$svg$Svg$Attributes$cy(
							$elm$core$String$fromFloat(cy)),
							$elm$svg$Svg$Attributes$r('14'),
							$elm$svg$Svg$Attributes$fill(fill)
						]),
					extra),
				_List_Nil);
		};
		switch (role) {
			case 0:
				return A2(
					$elm$svg$Svg$rect,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$x(
							$elm$core$String$fromFloat(cx - 14)),
							$elm$svg$Svg$Attributes$y(
							$elm$core$String$fromFloat(cy - 14)),
							$elm$svg$Svg$Attributes$width('28'),
							$elm$svg$Svg$Attributes$height('28'),
							$elm$svg$Svg$Attributes$rx('3'),
							$elm$svg$Svg$Attributes$fill(fill),
							$elm$svg$Svg$Attributes$stroke('var(--nut)'),
							$elm$svg$Svg$Attributes$strokeWidth('2.5')
						]),
					_List_Nil);
			case 1:
				return ring(
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$stroke('var(--chord-bd)'),
							$elm$svg$Svg$Attributes$strokeWidth('2'),
							$elm$svg$Svg$Attributes$strokeDasharray('4 3')
						]));
			case 2:
				return ring(
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$stroke('var(--chord-bd)'),
							$elm$svg$Svg$Attributes$strokeWidth('2'),
							$elm$svg$Svg$Attributes$strokeLinecap('round'),
							$elm$svg$Svg$Attributes$strokeDasharray('0.1 4')
						]));
			case 3:
				return ring(
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$stroke('var(--chord-bd)'),
							$elm$svg$Svg$Attributes$strokeWidth('1.6'),
							$elm$svg$Svg$Attributes$strokeDasharray('4 3'),
							$elm$svg$Svg$Attributes$strokeOpacity('0.5')
						]));
			default:
				return ring(
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$stroke('var(--note-bd)'),
							$elm$svg$Svg$Attributes$strokeWidth('1.3'),
							$elm$svg$Svg$Attributes$strokeOpacity('0.6')
						]));
		}
	});
var $author$project$Main$accidentalGap = 1.5;
var $author$project$Main$accidentalPath = function (c) {
	switch (c) {
		case '♭':
			return $elm$core$Maybe$Just('M0,-10 H0.8 V-3.7 C2.3,-5.2 5.0,-5.0 5.0,-3.1 C5.0,-1.5 2.7,-0.3 0,1.1 Z M0.8,-2.6 V-0.1 C2.1,-0.9 3.5,-1.9 3.5,-2.9 C3.5,-3.9 1.9,-3.7 0.8,-2.6 Z');
		case '♯':
			return $elm$core$Maybe$Just('M1.0,-9.6 H1.6 V1.4 H1.0 Z M3.4,-10.4 H4.0 V0.6 H3.4 Z M0,-5.6 L5,-7.0 V-5.7 L0,-4.3 Z M0,-1.6 L5,-3.0 V-1.7 L0,-0.3 Z');
		case 'x':
			return $elm$core$Maybe$Just('M0,-7 H1.3 L5,-2.5 V-1.2 H3.7 L0,-5.7 Z M5,-7 V-5.7 L1.3,-1.2 H0 V-2.5 L3.7,-7 Z');
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Main$accidentalWidth = 4.5;
var $elm$core$String$filter = _String_filter;
var $elm$svg$Svg$Attributes$fontWeight = _VirtualDom_attribute('font-weight');
var $author$project$Main$letterWidth = function (c) {
	switch (c) {
		case 'A':
			return 9.45;
		case 'B':
			return 8.94;
		case 'C':
			return 9.56;
		case 'D':
			return 9.64;
		case 'E':
			return 8.01;
		case 'F':
			return 7.69;
		case 'G':
			return 9.81;
		case 'R':
			return 8.95;
		case '1':
			return 6.58;
		case '2':
			return 8.28;
		case '3':
			return 8.62;
		case '4':
			return 8.85;
		case '5':
			return 8.55;
		case '6':
			return 8.81;
		case '7':
			return 7.78;
		default:
			return 9;
	}
};
var $author$project$Main$degreeLabel = F3(
	function (name, cx, y) {
		var step = $author$project$Main$accidentalWidth + $author$project$Main$accidentalGap;
		var _v0 = _Utils_Tuple2(
			A2(
				$elm$core$String$filter,
				function (c) {
					return !_Utils_eq(
						$author$project$Main$accidentalPath(c),
						$elm$core$Maybe$Nothing);
				},
				name),
			A2(
				$elm$core$String$filter,
				function (c) {
					return _Utils_eq(
						$author$project$Main$accidentalPath(c),
						$elm$core$Maybe$Nothing);
				},
				name));
		var accs = _v0.a;
		var rest = _v0.b;
		var glyphs = A2(
			$elm$core$List$filterMap,
			$author$project$Main$accidentalPath,
			$elm$core$String$toList(accs));
		var restW = $elm$core$List$sum(
			A2(
				$elm$core$List$map,
				$author$project$Main$letterWidth,
				$elm$core$String$toList(rest)));
		var left = cx - ((($elm$core$List$length(glyphs) * step) + restW) / 2);
		var glyphAt = F2(
			function (i, d) {
				return A2(
					$elm$svg$Svg$path,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$d(d),
							$elm$svg$Svg$Attributes$fillRule('evenodd'),
							$elm$svg$Svg$Attributes$transform(
							'translate(' + ($elm$core$String$fromFloat(left + (i * step)) + (',' + ($elm$core$String$fromFloat(y - 3.5) + ') scale(0.9)'))))
						]),
					_List_Nil);
			});
		return A2(
			$elm$core$List$cons,
			A2(
				$elm$svg$Svg$text_,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$x(
						$elm$core$String$fromFloat(
							left + ($elm$core$List$length(glyphs) * step))),
						$elm$svg$Svg$Attributes$y(
						$elm$core$String$fromFloat(y)),
						$elm$svg$Svg$Attributes$textAnchor('start'),
						$elm$svg$Svg$Attributes$fontSize('13'),
						$elm$svg$Svg$Attributes$fontWeight('700'),
						$elm$svg$Svg$Attributes$fontFamily($author$project$Main$svgFont)
					]),
				_List_fromArray(
					[
						$elm$svg$Svg$text(rest)
					])),
			A2($elm$core$List$indexedMap, glyphAt, glyphs));
	});
var $author$project$Main$degreeName = F2(
	function (board, n) {
		var interval = A2($elm$core$Basics$modBy, 12, n - board.d);
		var common = A2(
			$elm$core$Maybe$withDefault,
			'',
			$elm$core$List$head(
				A2(
					$elm$core$List$drop,
					interval,
					_List_fromArray(
						['R', '♭2', '2', '♭3', '3', '4', '♭5', '5', '♭6', '6', '♭7', '7']))));
		return A2(
			$elm$core$Maybe$withDefault,
			common,
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$second,
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (_v0) {
							var i = _v0.a;
							var lbl = _v0.b;
							return _Utils_eq(i, interval) && (lbl !== '');
						},
						A3(
							$elm$core$List$map2,
							$elm$core$Tuple$pair,
							$author$project$Main$scaleIntervals(board.a),
							$author$project$Main$intervalLabels(board.a))))));
	});
var $author$project$Main$offChordOpacity = 0.4;
var $author$project$Main$offDegreeChordOpacity = 0.6;
var $elm$svg$Svg$Attributes$opacity = _VirtualDom_attribute('opacity');
var $author$project$Main$noteFade = F3(
	function (board, s, n) {
		var offString = function () {
			var _v1 = board.y;
			if (!_v1.$) {
				var t = _v1.a;
				return !_Utils_eq(t, s);
			} else {
				return false;
			}
		}();
		var offChord = function () {
			var _v0 = board.bh;
			if (!_v0.$) {
				var chord = _v0.a;
				return !A2($elm$core$List$member, n, chord.cs);
			} else {
				return false;
			}
		}();
		return offString ? _List_fromArray(
			[
				$elm$svg$Svg$Attributes$opacity(
				$elm$core$String$fromFloat($author$project$Main$offStringOpacity))
			]) : (offChord ? _List_fromArray(
			[
				$elm$svg$Svg$Attributes$opacity(
				$elm$core$String$fromFloat(
					_Utils_eq(board.af, $elm$core$Maybe$Nothing) ? $author$project$Main$offChordOpacity : $author$project$Main$offDegreeChordOpacity))
			]) : _List_Nil);
	});
var $author$project$Main$noteHalo = F3(
	function (role, cx, cy) {
		if (!role) {
			return A2(
				$elm$svg$Svg$rect,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$x(
						$elm$core$String$fromFloat(cx - 17)),
						$elm$svg$Svg$Attributes$y(
						$elm$core$String$fromFloat(cy - 17)),
						$elm$svg$Svg$Attributes$width('34'),
						$elm$svg$Svg$Attributes$height('34'),
						$elm$svg$Svg$Attributes$rx('6'),
						$elm$svg$Svg$Attributes$fill('var(--bg)')
					]),
				_List_Nil);
		} else {
			return A2(
				$elm$svg$Svg$circle,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$cx(
						$elm$core$String$fromFloat(cx)),
						$elm$svg$Svg$Attributes$cy(
						$elm$core$String$fromFloat(cy)),
						$elm$svg$Svg$Attributes$r('17'),
						$elm$svg$Svg$Attributes$fill('var(--bg)')
					]),
				_List_Nil);
		}
	});
var $author$project$Main$noteLabel = F3(
	function (name, cx, y) {
		var letterNode = F3(
			function (x, anchor, txt) {
				return A2(
					$elm$svg$Svg$text_,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$x(
							$elm$core$String$fromFloat(x)),
							$elm$svg$Svg$Attributes$y(
							$elm$core$String$fromFloat(y)),
							$elm$svg$Svg$Attributes$textAnchor(anchor),
							$elm$svg$Svg$Attributes$fontSize('13'),
							$elm$svg$Svg$Attributes$fontWeight('700'),
							$elm$svg$Svg$Attributes$fontFamily($author$project$Main$svgFont)
						]),
					_List_fromArray(
						[
							$elm$svg$Svg$text(txt)
						]));
			});
		var _v0 = $elm$core$String$uncons(name);
		if (!_v0.$) {
			var _v1 = _v0.a;
			var letter = _v1.a;
			var acc = _v1.b;
			var step = $author$project$Main$accidentalWidth + $author$project$Main$accidentalGap;
			var letterW = $author$project$Main$letterWidth(letter);
			var glyphs = A2(
				$elm$core$List$filterMap,
				$author$project$Main$accidentalPath,
				$elm$core$String$toList(acc));
			var left = cx - ((letterW + ($elm$core$List$length(glyphs) * step)) / 2);
			var glyphAt = F2(
				function (i, d) {
					return A2(
						$elm$svg$Svg$path,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$d(d),
								$elm$svg$Svg$Attributes$fillRule('evenodd'),
								$elm$svg$Svg$Attributes$transform(
								'translate(' + ($elm$core$String$fromFloat(((left + letterW) + $author$project$Main$accidentalGap) + (i * step)) + (',' + ($elm$core$String$fromFloat(y - 3.5) + ') scale(0.9)'))))
							]),
						_List_Nil);
				});
			return $elm$core$List$isEmpty(glyphs) ? _List_fromArray(
				[
					A3(letterNode, cx, 'middle', name)
				]) : A2(
				$elm$core$List$cons,
				A3(
					letterNode,
					left,
					'start',
					$elm$core$String$fromChar(letter)),
				A2($elm$core$List$indexedMap, glyphAt, glyphs));
		} else {
			return _List_Nil;
		}
	});
var $author$project$Main$Fifth = 2;
var $author$project$Main$Other = 4;
var $author$project$Main$Root = 0;
var $author$project$Main$Third = 1;
var $author$project$Main$chordRole = F2(
	function (chord, n) {
		var interval = A2($elm$core$Basics$modBy, 12, n - chord.d);
		return (!interval) ? 0 : (_Utils_eq(interval, chord.ap) ? 1 : (_Utils_eq(interval, chord.am) ? 2 : 4));
	});
var $author$project$Main$Seventh = 3;
var $author$project$Main$chromaticSeventh = function (scale) {
	return _Utils_eq(scale, $author$project$Main$ChromaticMajor) ? 11 : 10;
};
var $author$project$Main$chromaticThird = function (scale) {
	return _Utils_eq(scale, $author$project$Main$ChromaticMajor) ? 4 : 3;
};
var $author$project$Main$scaleRole = F2(
	function (board, n) {
		if ($author$project$Main$isChromatic(board.a)) {
			var interval = A2($elm$core$Basics$modBy, 12, n - board.d);
			return (!interval) ? 0 : (_Utils_eq(
				interval,
				$author$project$Main$chromaticThird(board.a)) ? 1 : ((interval === 7) ? 2 : (_Utils_eq(
				interval,
				$author$project$Main$chromaticSeventh(board.a)) ? 3 : 4)));
		} else {
			var thirdInterval = $author$project$Main$thirdOf(board.a);
			var seventhInterval = $author$project$Main$seventhOf(board.a);
			var interval = A2($elm$core$Basics$modBy, 12, n - board.d);
			return (!interval) ? 0 : (_Utils_eq(interval, thirdInterval) ? 1 : (_Utils_eq(
				interval,
				$author$project$Main$fifthInterval(board.a)) ? 2 : (_Utils_eq(interval, seventhInterval) ? 3 : 4)));
		}
	});
var $author$project$Main$noteRole = F2(
	function (board, n) {
		var _v0 = board.bh;
		if (!_v0.$) {
			var chord = _v0.a;
			return A2($author$project$Main$chordRole, chord, n);
		} else {
			return A2($author$project$Main$scaleRole, board, n);
		}
	});
var $author$project$Main$diagonalBoxOf = F5(
	function (tuning, scale, root, s, f) {
		var rel = A2(
			$elm$core$Basics$modBy,
			12,
			(f - A3($author$project$Main$diagonalAnchor, tuning, scale, root)) - A2($author$project$Main$boxShift, tuning, s));
		var matches = function (shape) {
			var memberMod = function (rels) {
				return A2(
					$elm$core$List$member,
					rel,
					A2(
						$elm$core$List$map,
						$elm$core$Basics$modBy(12),
						rels));
			};
			return ((_Utils_eq(s, shape.aH) && memberMod(shape.a4)) || (_Utils_eq(s, shape.ar) && memberMod(shape.bf))) ? $elm$core$Maybe$Just(shape.bi) : $elm$core$Maybe$Nothing;
		};
		return $elm$core$List$head(
			A2(
				$elm$core$List$filterMap,
				matches,
				A2(
					$author$project$Main$diagonalShapesFor,
					$author$project$Main$stringCount(tuning),
					scale)));
	});
var $author$project$Main$isInScale = F2(
	function (board, n) {
		return A2(
			$elm$core$List$member,
			A2($elm$core$Basics$modBy, 12, n),
			$author$project$Main$scaleNotes(board));
	});
var $author$project$Main$positionBox = F3(
	function (board, s, f) {
		return $author$project$Main$isDiagonal(board.a) ? A5($author$project$Main$diagonalBoxOf, board.b, board.a, board.d, s, f) : (A2(
			$author$project$Main$isInScale,
			board,
			A3($author$project$Main$noteAt, board.b, s, f)) ? $elm$core$Maybe$Just(0) : $elm$core$Maybe$Nothing);
	});
var $author$project$Main$drawNoteAt = F3(
	function (board, s, f) {
		var _v0 = A3($author$project$Main$positionBox, board, s, f);
		if (!_v0.$) {
			var n = A3($author$project$Main$noteAt, board.b, s, f);
			var role = A2($author$project$Main$noteRole, board, n);
			var textColor = function () {
				if ($author$project$Main$isChromatic(board.a)) {
					return 'var(--note-text)';
				} else {
					switch (role) {
						case 0:
							return 'var(--root-text)';
						case 1:
							return 'var(--note-text)';
						case 2:
							return 'var(--note-text)';
						case 3:
							return 'var(--note-text)';
						default:
							return 'var(--note-text)';
					}
				}
			}();
			var cy = $author$project$Main$stringY(s);
			var cx = $author$project$Main$noteX(f);
			var labelNode = A2(
				$elm$svg$Svg$g,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$fill(textColor)
					]),
				board.J ? A3(
					$author$project$Main$degreeLabel,
					A2($author$project$Main$degreeName, board, n),
					cx,
					cy + 4) : A3(
					$author$project$Main$noteLabel,
					A2($author$project$Main$spelledName, board, n),
					cx,
					cy + 4));
			var background = function () {
				if ($author$project$Main$isChromatic(board.a)) {
					return A4(
						$author$project$Main$chromaticMarker,
						role,
						cx,
						cy,
						$author$project$Main$hueless(board) ? 'var(--note-bg)' : $author$project$Main$pitchColor(n));
				} else {
					switch (role) {
						case 0:
							return A2(
								$elm$svg$Svg$rect,
								_List_fromArray(
									[
										$elm$svg$Svg$Attributes$x(
										$elm$core$String$fromFloat(cx - 14)),
										$elm$svg$Svg$Attributes$y(
										$elm$core$String$fromFloat(cy - 14)),
										$elm$svg$Svg$Attributes$width('28'),
										$elm$svg$Svg$Attributes$height('28'),
										$elm$svg$Svg$Attributes$rx('3'),
										$elm$svg$Svg$Attributes$fill('var(--root-bg)'),
										$elm$svg$Svg$Attributes$stroke('var(--root-bg)'),
										$elm$svg$Svg$Attributes$strokeWidth('1')
									]),
								_List_Nil);
						case 1:
							return A2(
								$elm$svg$Svg$circle,
								_List_fromArray(
									[
										$elm$svg$Svg$Attributes$cx(
										$elm$core$String$fromFloat(cx)),
										$elm$svg$Svg$Attributes$cy(
										$elm$core$String$fromFloat(cy)),
										$elm$svg$Svg$Attributes$r('14'),
										$elm$svg$Svg$Attributes$fill('var(--note-bg)'),
										$elm$svg$Svg$Attributes$stroke('var(--chord-bd)'),
										$elm$svg$Svg$Attributes$strokeWidth('1.8'),
										$elm$svg$Svg$Attributes$strokeDasharray('4 3')
									]),
								_List_Nil);
						case 2:
							return A2(
								$elm$svg$Svg$circle,
								_List_fromArray(
									[
										$elm$svg$Svg$Attributes$cx(
										$elm$core$String$fromFloat(cx)),
										$elm$svg$Svg$Attributes$cy(
										$elm$core$String$fromFloat(cy)),
										$elm$svg$Svg$Attributes$r('14'),
										$elm$svg$Svg$Attributes$fill('var(--note-bg)'),
										$elm$svg$Svg$Attributes$stroke('var(--chord-bd)'),
										$elm$svg$Svg$Attributes$strokeWidth('1.8'),
										$elm$svg$Svg$Attributes$strokeLinecap('round'),
										$elm$svg$Svg$Attributes$strokeDasharray('0.1 4')
									]),
								_List_Nil);
						case 3:
							return A2(
								$elm$svg$Svg$circle,
								_List_fromArray(
									[
										$elm$svg$Svg$Attributes$cx(
										$elm$core$String$fromFloat(cx)),
										$elm$svg$Svg$Attributes$cy(
										$elm$core$String$fromFloat(cy)),
										$elm$svg$Svg$Attributes$r('14'),
										$elm$svg$Svg$Attributes$fill('var(--note-bg)'),
										$elm$svg$Svg$Attributes$stroke('var(--chord-bd)'),
										$elm$svg$Svg$Attributes$strokeWidth('1.5'),
										$elm$svg$Svg$Attributes$strokeDasharray('4 3'),
										$elm$svg$Svg$Attributes$strokeOpacity('0.5')
									]),
								_List_Nil);
						default:
							return A2(
								$elm$svg$Svg$circle,
								_List_fromArray(
									[
										$elm$svg$Svg$Attributes$cx(
										$elm$core$String$fromFloat(cx)),
										$elm$svg$Svg$Attributes$cy(
										$elm$core$String$fromFloat(cy)),
										$elm$svg$Svg$Attributes$r('14'),
										$elm$svg$Svg$Attributes$fill('var(--note-bg)'),
										$elm$svg$Svg$Attributes$stroke('var(--note-bd)'),
										$elm$svg$Svg$Attributes$strokeWidth('1.3'),
										$elm$svg$Svg$Attributes$strokeOpacity('0.5')
									]),
								_List_Nil);
					}
				}
			}();
			return $elm$core$Maybe$Just(
				A2(
					$elm$svg$Svg$g,
					A3($author$project$Main$noteFade, board, s, n),
					_Utils_ap(
						$author$project$Main$isMono(board) ? _List_fromArray(
							[
								A3($author$project$Main$noteHalo, role, cx, cy)
							]) : _List_Nil,
						_List_fromArray(
							[background, labelNode]))));
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Main$drawNotes = function (board) {
	var forString = function (s) {
		return A2(
			$elm$core$List$filterMap,
			A2($author$project$Main$drawNoteAt, board, s),
			A2($elm$core$List$range, 0, $author$project$Main$numFrets));
	};
	return A2(
		$elm$core$List$concatMap,
		forString,
		A2(
			$elm$core$List$range,
			1,
			$author$project$Main$stringCount(board.b)));
};
var $author$project$Main$drawStrings = function (board) {
	var rightX = ($author$project$Main$leftMargin + $author$project$Main$nutWidth) + ($author$project$Main$fretWidth * $author$project$Main$numFrets);
	var lit = function (s) {
		return _Utils_eq(
			board.y,
			$elm$core$Maybe$Just(s));
	};
	var leftX = $author$project$Main$leftMargin;
	var drawLine = function (s) {
		return A2(
			$elm$svg$Svg$line,
			_List_fromArray(
				[
					$elm$svg$Svg$Attributes$x1(
					$elm$core$String$fromFloat(leftX)),
					$elm$svg$Svg$Attributes$x2(
					$elm$core$String$fromFloat(rightX)),
					$elm$svg$Svg$Attributes$y1(
					$elm$core$String$fromFloat(
						$author$project$Main$stringY(s))),
					$elm$svg$Svg$Attributes$y2(
					$elm$core$String$fromFloat(
						$author$project$Main$stringY(s))),
					$elm$svg$Svg$Attributes$stroke(
					lit(s) ? 'var(--string-on)' : 'var(--string)'),
					$elm$svg$Svg$Attributes$strokeWidth(
					lit(s) ? '2.4' : '1')
				]),
			_List_Nil);
	};
	return A2(
		$elm$core$List$map,
		drawLine,
		A2(
			$elm$core$List$range,
			1,
			$author$project$Main$stringCount(board.b)));
};
var $author$project$Main$boxBlendPct = '55%';
var $elm$svg$Svg$pattern = $elm$svg$Svg$trustedNode('pattern');
var $elm$svg$Svg$Attributes$patternTransform = _VirtualDom_attribute('patternTransform');
var $elm$svg$Svg$Attributes$patternUnits = _VirtualDom_attribute('patternUnits');
var $author$project$Main$overlapStripePattern = F3(
	function (prefix, _v0, _v1) {
		var b1 = _v0.a;
		var b2 = _v0.b;
		var m1 = _v1.a;
		var m2 = _v1.b;
		var period = 14;
		var half = period / 2;
		var blended = F2(
			function (muted, b) {
				return 'color-mix(in srgb, ' + (A2($author$project$Main$boxFill, muted, b) + (' ' + ($author$project$Main$boxBlendPct + ', var(--bg))')));
			});
		return A2(
			$elm$svg$Svg$pattern,
			_List_fromArray(
				[
					$elm$svg$Svg$Attributes$id(
					_Utils_ap(
						prefix,
						A2(
							$author$project$Main$stripeId,
							_Utils_Tuple2(b1, b2),
							_Utils_Tuple2(m1, m2)))),
					$elm$svg$Svg$Attributes$patternUnits('userSpaceOnUse'),
					$elm$svg$Svg$Attributes$width(
					$elm$core$String$fromFloat(period)),
					$elm$svg$Svg$Attributes$height(
					$elm$core$String$fromFloat(period)),
					$elm$svg$Svg$Attributes$patternTransform('rotate(45)')
				]),
			_List_fromArray(
				[
					A2(
					$elm$svg$Svg$rect,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$x('0'),
							$elm$svg$Svg$Attributes$y('0'),
							$elm$svg$Svg$Attributes$width(
							$elm$core$String$fromFloat(half)),
							$elm$svg$Svg$Attributes$height(
							$elm$core$String$fromFloat(period)),
							$elm$svg$Svg$Attributes$fill(
							A2(blended, m1, b1))
						]),
					_List_Nil),
					A2(
					$elm$svg$Svg$rect,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$x(
							$elm$core$String$fromFloat(half)),
							$elm$svg$Svg$Attributes$y('0'),
							$elm$svg$Svg$Attributes$width(
							$elm$core$String$fromFloat(half)),
							$elm$svg$Svg$Attributes$height(
							$elm$core$String$fromFloat(period)),
							$elm$svg$Svg$Attributes$fill(
							A2(blended, m2, b2))
						]),
					_List_Nil)
				]));
	});
var $author$project$Main$stripeMutings = _List_fromArray(
	[
		_Utils_Tuple2(false, false),
		_Utils_Tuple2(true, false),
		_Utils_Tuple2(false, true),
		_Utils_Tuple2(true, true)
	]);
var $author$project$Main$stripePatternDefs = function (board) {
	return A2(
		$elm$svg$Svg$defs,
		_List_Nil,
		A2(
			$elm$core$List$concatMap,
			function (pair) {
				return A2(
					$elm$core$List$map,
					A2($author$project$Main$overlapStripePattern, board.an, pair),
					$author$project$Main$stripeMutings);
			},
			_List_fromArray(
				[
					_Utils_Tuple2(1, 2),
					_Utils_Tuple2(2, 3),
					_Utils_Tuple2(3, 4),
					_Utils_Tuple2(4, 5),
					_Utils_Tuple2(5, 1)
				])));
};
var $author$project$Main$totalHeight = function (n) {
	return ($author$project$Main$topMargin + $author$project$Main$fretboardHeight(n)) + 80;
};
var $author$project$Main$viewFretboard = function (board) {
	var strings = $author$project$Main$stringCount(board.b);
	var neckAndRegions = $author$project$Main$isLassoedBoard(board) ? _Utils_ap(
		$author$project$Main$drawFretMarkers(strings),
		_Utils_ap(
			$author$project$Main$drawFretLines(strings),
			_Utils_ap(
				$author$project$Main$drawStrings(board),
				$author$project$Main$drawBoxRegions(board)))) : _Utils_ap(
		$author$project$Main$drawFretMarkers(strings),
		_Utils_ap(
			$author$project$Main$drawBoxRegions(board),
			_Utils_ap(
				$author$project$Main$drawFretLines(strings),
				$author$project$Main$drawStrings(board))));
	return A2(
		$elm$svg$Svg$svg,
		_List_fromArray(
			[
				$elm$svg$Svg$Attributes$viewBox(
				'0 0 ' + ($elm$core$String$fromFloat($author$project$Main$totalWidth) + (' ' + $elm$core$String$fromFloat(
					$author$project$Main$totalHeight(strings))))),
				$elm$svg$Svg$Attributes$width(
				$elm$core$String$fromFloat($author$project$Main$totalWidth)),
				$elm$svg$Svg$Attributes$style('max-width: 100%; height: auto;')
			]),
		$elm$core$List$concat(
			_List_fromArray(
				[
					_List_fromArray(
					[
						$author$project$Main$stripePatternDefs(board)
					]),
					neckAndRegions,
					$author$project$Main$drawFifthsLadders(board),
					$author$project$Main$drawNotes(board),
					$author$project$Main$drawFretNumbers(strings),
					$author$project$Main$drawInlayDots(strings),
					$author$project$Main$drawHitAreas(board)
				])));
};
var $author$project$Main$viewNeck = F4(
	function (model, many, i, neck) {
		var slot = A2($author$project$Main$committedIndexOf, model, i);
		var board = A3($author$project$Main$boardAt, model, slot, neck);
		var beingDragged = function () {
			var _v0 = model.X;
			if (!_v0.$) {
				var drag = _v0.a;
				return _Utils_eq(drag.aB, i);
			} else {
				return false;
			}
		}();
		return (!many) ? A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A3($author$project$Main$neckHeading, model, slot, board),
					$author$project$Main$viewFretboard(board)
				])) : A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('neck-row'),
					A2($elm$html$Html$Attributes$style, 'display', 'flex'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'flex-start'),
					A2($elm$html$Html$Attributes$style, 'gap', '8px'),
					A2($elm$html$Html$Attributes$style, 'padding', '6px 6px 18px'),
					A2(
					$elm$html$Html$Attributes$style,
					'background',
					beingDragged ? 'var(--btn-bg)' : 'transparent'),
					A2($elm$html$Html$Attributes$style, 'border-radius', '6px')
				]),
			_List_fromArray(
				[
					$author$project$Main$dragHandle(slot),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'min-width', '0'),
							A2($elm$html$Html$Attributes$style, 'flex', '1')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									A2($elm$html$Html$Attributes$style, 'display', 'flex'),
									A2($elm$html$Html$Attributes$style, 'align-items', 'flex-start'),
									A2($elm$html$Html$Attributes$style, 'gap', '8px')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											A2($elm$html$Html$Attributes$style, 'flex', '1'),
											A2($elm$html$Html$Attributes$style, 'min-width', '0')
										]),
									_List_fromArray(
										[
											A3($author$project$Main$neckHeading, model, slot, board)
										])),
									$author$project$Main$removeNeckButton(slot)
								])),
							$author$project$Main$viewFretboard(board)
						]))
				]));
	});
var $author$project$Main$TuneAll = function (a) {
	return {$: 6, a: a};
};
var $author$project$Main$stepperButton = F2(
	function (msg, glyph) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick(msg),
					A2($elm$html$Html$Attributes$style, 'padding', '0 6px'),
					A2($elm$html$Html$Attributes$style, 'border', '1px solid var(--btn-bd)'),
					A2($elm$html$Html$Attributes$style, 'border-radius', '4px'),
					A2($elm$html$Html$Attributes$style, 'cursor', 'pointer'),
					A2($elm$html$Html$Attributes$style, 'font-size', '11px'),
					A2($elm$html$Html$Attributes$style, 'line-height', '1.4'),
					A2($elm$html$Html$Attributes$style, 'font-family', 'inherit'),
					A2($elm$html$Html$Attributes$style, 'background', 'var(--btn-bg)'),
					A2($elm$html$Html$Attributes$style, 'color', 'var(--btn-text)')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(glyph)
				]));
	});
var $author$project$Main$allStringsStepper = A2(
	$elm$html$Html$div,
	_List_fromArray(
		[
			A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
			A2($elm$html$Html$Attributes$style, 'flex-direction', 'column'),
			A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
			A2($elm$html$Html$Attributes$style, 'margin', '0 10px 0 3px'),
			A2($elm$html$Html$Attributes$style, 'padding-right', '10px'),
			A2($elm$html$Html$Attributes$style, 'border-right', '1px solid var(--btn-bd)')
		]),
	_List_fromArray(
		[
			A2(
			$author$project$Main$stepperButton,
			$author$project$Main$TuneAll(1),
			'▲'),
			A2(
			$elm$html$Html$span,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
					A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
					A2($elm$html$Html$Attributes$style, 'padding', '2px 0'),
					A2($elm$html$Html$Attributes$style, 'min-width', '26px'),
					A2($elm$html$Html$Attributes$style, 'text-align', 'center'),
					A2($elm$html$Html$Attributes$style, 'color', 'var(--text)')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('All')
				])),
			A2(
			$author$project$Main$stepperButton,
			$author$project$Main$TuneAll(-1),
			'▼')
		]));
var $author$project$Main$SetTuning = function (a) {
	return {$: 2, a: a};
};
var $author$project$Main$customButton = function (model) {
	return A2(
		$elm$html$Html$button,
		_Utils_ap(
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick(
					$author$project$Main$SetTuning(
						$author$project$Main$customFrom(model.b.i))),
					A2($elm$html$Html$Attributes$style, 'min-width', '80px')
				]),
			$author$project$Main$buttonBaseStyle(
				$author$project$Main$isCustom(model.b))),
		_List_fromArray(
			[
				$elm$html$Html$text('Custom')
			]));
};
var $author$project$Main$ToggleColumns = {$: 12};
var $author$project$Main$columnsToggle = function (model) {
	return A2(
		$elm$html$Html$button,
		_Utils_ap(
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick($author$project$Main$ToggleColumns),
					A2($elm$html$Html$Attributes$style, 'min-width', '80px')
				]),
			$author$project$Main$buttonBaseStyle(model.W)),
		_List_fromArray(
			[
				$elm$html$Html$text('Two columns')
			]));
};
var $author$project$Main$ToggleDegrees = {$: 11};
var $author$project$Main$degreesToggle = function (model) {
	return A2(
		$elm$html$Html$button,
		_Utils_ap(
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick($author$project$Main$ToggleDegrees),
					A2($elm$html$Html$Attributes$style, 'min-width', '80px')
				]),
			$author$project$Main$buttonBaseStyle(model.J)),
		_List_fromArray(
			[
				$elm$html$Html$text('Degrees')
			]));
};
var $author$project$Main$SetFocus = function (a) {
	return {$: 8, a: a};
};
var $author$project$Main$stepper = F2(
	function (value, toMsg) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
					A2($elm$html$Html$Attributes$style, 'flex-direction', 'column'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'margin', '0 3px')
				]),
			_List_fromArray(
				[
					A2(
					$author$project$Main$stepperButton,
					toMsg(1),
					'▲'),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
							A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
							A2($elm$html$Html$Attributes$style, 'padding', '2px 0'),
							A2($elm$html$Html$Attributes$style, 'min-width', '26px'),
							A2($elm$html$Html$Attributes$style, 'text-align', 'center'),
							A2($elm$html$Html$Attributes$style, 'color', 'var(--text)')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(value)
						])),
					A2(
					$author$project$Main$stepperButton,
					toMsg(-1),
					'▼')
				]));
	});
var $author$project$Main$highlightFrets = function (model) {
	var _v0 = model.v;
	if (_v0.$ === 1) {
		return _List_Nil;
	} else {
		var _v1 = _v0.a;
		var lo = _v1.a;
		var hi = _v1.b;
		return _List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
						A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
						A2($elm$html$Html$Attributes$style, 'gap', '2px'),
						A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
						A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Frets'),
						A2(
						$author$project$Main$stepper,
						$elm$core$String$fromInt(lo),
						function (d) {
							return $author$project$Main$SetFocus(
								$elm$core$Maybe$Just(
									_Utils_Tuple2(lo + d, hi)));
						}),
						$elm$html$Html$text('–'),
						A2(
						$author$project$Main$stepper,
						$elm$core$String$fromInt(hi),
						function (d) {
							return $author$project$Main$SetFocus(
								$elm$core$Maybe$Just(
									_Utils_Tuple2(lo, hi + d)));
						})
					]))
			]);
	}
};
var $author$project$Main$SetStringFocus = function (a) {
	return {$: 9, a: a};
};
var $author$project$Main$highlightString = function (model) {
	var _v0 = model.y;
	if (_v0.$ === 1) {
		return _List_Nil;
	} else {
		var s = _v0.a;
		return _List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
						A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
						A2($elm$html$Html$Attributes$style, 'gap', '2px'),
						A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
						A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('String'),
						A2(
						$author$project$Main$stepper,
						A2($author$project$Main$stringLabel, model.b, s),
						function (d) {
							return $author$project$Main$SetStringFocus(
								$elm$core$Maybe$Just(s - d));
						})
					]))
			]);
	}
};
var $author$project$Main$defaultFocus = _Utils_Tuple2(4, 8);
var $author$project$Main$highlightToggle = function (model) {
	var on = !_Utils_eq(model.v, $elm$core$Maybe$Nothing);
	return A2(
		$elm$html$Html$button,
		_Utils_ap(
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick(
					$author$project$Main$SetFocus(
						on ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just($author$project$Main$defaultFocus))),
					A2($elm$html$Html$Attributes$style, 'min-width', '80px')
				]),
			$author$project$Main$buttonBaseStyle(on)),
		_List_fromArray(
			[
				$elm$html$Html$text('Highlight shapes')
			]));
};
var $author$project$Main$SetShading = function (a) {
	return {$: 10, a: a};
};
var $author$project$Main$shadingSelector = function (model) {
	var options = _List_fromArray(
		[
			_Utils_Tuple2(0, 'Colors'),
			_Utils_Tuple2(1, 'Monochrome'),
			_Utils_Tuple2(2, 'Off')
		]);
	var last = $elm$core$List$length(options) - 1;
	var segment = F2(
		function (i, _v0) {
			var sh = _v0.a;
			var lbl = _v0.b;
			return A2(
				$elm$html$Html$button,
				_Utils_ap(
					$author$project$Main$buttonBaseStyle(
						_Utils_eq(model.s, sh)),
					_List_fromArray(
						[
							$elm$html$Html$Events$onClick(
							$author$project$Main$SetShading(sh)),
							A2(
							$elm$html$Html$Attributes$style,
							'margin',
							(!i) ? '0' : '0 0 0 -1px'),
							A2(
							$elm$html$Html$Attributes$style,
							'border-radius',
							(!i) ? '6px 0 0 6px' : (_Utils_eq(i, last) ? '0 6px 6px 0' : '0'))
						])),
				_List_fromArray(
					[
						$elm$html$Html$text(lbl)
					]));
		});
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
				A2($elm$html$Html$Attributes$style, 'margin-right', '4px')
			]),
		A2($elm$core$List$indexedMap, segment, options));
};
var $author$project$Main$ChangeStringCount = function (a) {
	return {$: 7, a: a};
};
var $author$project$Main$stringCountControl = function (model) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
				A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
				A2($elm$html$Html$Attributes$style, 'gap', '2px'),
				A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
				A2($elm$html$Html$Attributes$style, 'color', 'var(--text-2)'),
				$elm$html$Html$Attributes$title('Strings are added and removed at the low end')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text('Strings'),
				A2(
				$author$project$Main$stepper,
				$elm$core$String$fromInt(
					$author$project$Main$stringCount(model.b)),
				$author$project$Main$ChangeStringCount)
			]));
};
var $author$project$Main$defaultStringFocus = $author$project$Main$stringCount;
var $author$project$Main$stringToggle = function (model) {
	var on = !_Utils_eq(model.y, $elm$core$Maybe$Nothing);
	return A2(
		$elm$html$Html$button,
		_Utils_ap(
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick(
					$author$project$Main$SetStringFocus(
						on ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(
							$author$project$Main$defaultStringFocus(model.b)))),
					A2($elm$html$Html$Attributes$style, 'min-width', '80px')
				]),
			$author$project$Main$buttonBaseStyle(on)),
		_List_fromArray(
			[
				$elm$html$Html$text('Highlight string')
			]));
};
var $author$project$Main$ToggleTuningList = {$: 13};
var $author$project$Main$tuningLabel = function (t) {
	return $author$project$Main$isCustom(t) ? ('Custom tuning: ' + A2(
		$elm$core$String$join,
		' ',
		A2(
			$elm$core$List$map,
			$author$project$Main$noteName,
			$elm$core$List$reverse(t.i)))) : (t.r + ' tuning');
};
var $author$project$Main$tuningToggle = function (model) {
	return A2(
		$elm$html$Html$button,
		_Utils_ap(
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick($author$project$Main$ToggleTuningList),
					A2($elm$html$Html$Attributes$style, 'min-width', '80px')
				]),
			$author$project$Main$buttonBaseStyle(model.aq)),
		_List_fromArray(
			[
				$elm$html$Html$text(
				_Utils_ap(
					$author$project$Main$tuningLabel(model.b),
					model.aq ? ' ▴' : ' ▾'))
			]));
};
var $author$project$Main$setupRow = function (model) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'margin-bottom', '8px'),
				A2($elm$html$Html$Attributes$style, 'display', 'flex'),
				A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
				A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap'),
				A2($elm$html$Html$Attributes$style, 'gap', '6px 12px')
			]),
		A2(
			$elm$core$List$cons,
			$author$project$Main$tuningToggle(model),
			A2(
				$elm$core$List$cons,
				$author$project$Main$stringCountControl(model),
				A2(
					$elm$core$List$cons,
					$author$project$Main$highlightToggle(model),
					_Utils_ap(
						$author$project$Main$highlightFrets(model),
						_Utils_ap(
							A2(
								$elm$core$List$cons,
								$author$project$Main$stringToggle(model),
								$author$project$Main$highlightString(model)),
							_List_fromArray(
								[
									$author$project$Main$degreesToggle(model),
									$author$project$Main$shadingSelector(model),
									$author$project$Main$columnsToggle(model)
								])))))));
};
var $author$project$Main$TuneString = F2(
	function (a, b) {
		return {$: 5, a: a, b: b};
	});
var $author$project$Main$stringStepper = F2(
	function (model, uiIndex) {
		var s = ($author$project$Main$stringCount(model.b) + 1) - uiIndex;
		var note = A2($author$project$Main$openString, model.b, s);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					A2($elm$html$Html$Attributes$style, 'display', 'inline-flex'),
					A2($elm$html$Html$Attributes$style, 'flex-direction', 'column'),
					A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
					A2($elm$html$Html$Attributes$style, 'margin', '0 3px')
				]),
			_List_fromArray(
				[
					A2(
					$author$project$Main$stepperButton,
					A2($author$project$Main$TuneString, s, 1),
					'▲'),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'font-size', '13px'),
							A2($elm$html$Html$Attributes$style, 'font-weight', '600'),
							A2($elm$html$Html$Attributes$style, 'padding', '2px 0'),
							A2($elm$html$Html$Attributes$style, 'min-width', '26px'),
							A2($elm$html$Html$Attributes$style, 'text-align', 'center'),
							A2($elm$html$Html$Attributes$style, 'color', 'var(--text)')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Main$noteName(note))
						])),
					A2(
					$author$project$Main$stepperButton,
					A2($author$project$Main$TuneString, s, -1),
					'▼')
				]));
	});
var $author$project$Main$tuningButton = F2(
	function (model, t) {
		return A2(
			$elm$html$Html$button,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Events$onClick(
						$author$project$Main$SetTuning(t)),
						A2($elm$html$Html$Attributes$style, 'min-width', '80px')
					]),
				$author$project$Main$buttonBaseStyle(
					_Utils_eq(model.b.m, t.m))),
			_List_fromArray(
				[
					$elm$html$Html$text(t.r)
				]));
	});
var $author$project$Main$viewOptions = function (model) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('no-print'),
				A2($elm$html$Html$Attributes$style, 'margin-bottom', '10px')
			]),
		_List_fromArray(
			[
				$author$project$Main$setupRow(model),
				model.aq ? $author$project$Main$controlBlock(
				_Utils_ap(
					A2(
						$elm$core$List$map,
						$author$project$Main$tuningButton(model),
						$author$project$Main$tuningsFor(
							$author$project$Main$stringCount(model.b))),
					_List_fromArray(
						[
							$author$project$Main$customButton(model)
						]))) : $elm$html$Html$text(''),
				(model.aq && $author$project$Main$isCustom(model.b)) ? A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						A2($elm$html$Html$Attributes$style, 'display', 'flex'),
						A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
						A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap')
					]),
				A2(
					$elm$core$List$cons,
					$author$project$Main$allStringsStepper,
					A2(
						$elm$core$List$map,
						$author$project$Main$stringStepper(model),
						A2(
							$elm$core$List$range,
							1,
							$author$project$Main$stringCount(model.b))))) : $elm$html$Html$text('')
			]));
};
var $author$project$Main$ToggleWakeLock = {$: 25};
var $author$project$Main$wakeLockButton = function (model) {
	return A2(
		$elm$html$Html$button,
		_Utils_ap(
			_List_fromArray(
				[
					$elm$html$Html$Events$onClick($author$project$Main$ToggleWakeLock),
					$elm$html$Html$Attributes$class('no-print'),
					A2($elm$html$Html$Attributes$style, 'min-width', '120px')
				]),
			$author$project$Main$buttonBaseStyle(model.aN)),
		_List_fromArray(
			[
				$elm$html$Html$text(
				model.aN ? 'Screen on' : 'Keep screen on')
			]));
};
var $author$project$Main$viewBody = function (model) {
	var necks = $author$project$Main$orderedNecks(model);
	var many = $elm$core$List$length(necks) > 1;
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$style, 'margin', '1rem 0.5rem')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('no-print'),
						A2($elm$html$Html$Attributes$style, 'display', 'flex'),
						A2($elm$html$Html$Attributes$style, 'justify-content', 'space-between'),
						A2($elm$html$Html$Attributes$style, 'align-items', 'center'),
						A2($elm$html$Html$Attributes$style, 'gap', '12px'),
						A2($elm$html$Html$Attributes$style, 'flex-wrap', 'wrap')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$h1,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('app-title'),
								A2($elm$html$Html$Attributes$style, 'margin', '0 0 6px')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('wide-only')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Guitar ')
									])),
								$elm$html$Html$text('Fretboard Visualizer')
							])),
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								A2($elm$html$Html$Attributes$style, 'display', 'flex'),
								A2($elm$html$Html$Attributes$style, 'gap', '6px')
							]),
						_List_fromArray(
							[
								$author$project$Main$practiceButton(model),
								$author$project$Main$gearButton(model),
								$author$project$Main$wakeLockButton(model)
							]))
					])),
				model.I ? $author$project$Main$viewOptions(model) : $elm$html$Html$text(''),
				model.k ? A2(
				$elm$html$Html$map,
				$author$project$Main$PracticeMsg,
				A2($author$project$Practice$view, $author$project$Main$totalWidth, model.aa)) : $elm$html$Html$text(''),
				A2(
				$elm$html$Html$div,
				_Utils_ap(
					_List_fromArray(
						[
							A2(
							$elm$html$Html$Attributes$style,
							'user-select',
							function () {
								var _v0 = model.X;
								if (!_v0.$) {
									return 'none';
								} else {
									return 'auto';
								}
							}())
						]),
					model.W ? _List_fromArray(
						[
							A2($elm$html$Html$Attributes$style, 'display', 'grid'),
							A2($elm$html$Html$Attributes$style, 'grid-template-columns', 'repeat(2, minmax(0, 1fr))'),
							A2($elm$html$Html$Attributes$style, 'column-gap', '16px'),
							A2(
							$elm$html$Html$Attributes$style,
							'width',
							$elm$core$String$fromFloat($author$project$Main$totalWidth) + 'px'),
							A2($elm$html$Html$Attributes$style, 'max-width', '100%')
						]) : _List_Nil),
				A2(
					$elm$core$List$indexedMap,
					A2($author$project$Main$viewNeck, model, many),
					necks)),
				$author$project$Main$addNeckButton,
				$author$project$Main$viewLegend(
				$author$project$Main$activeBoard(model))
			]));
};
var $author$project$Main$view = function (model) {
	return {
		cC: _List_fromArray(
			[
				$author$project$Main$viewBody(model)
			]),
		di: 'Guitar Fretboard Visualizer'
	};
};
var $author$project$Main$main = $elm$browser$Browser$application(
	{cU: $author$project$Main$init, c6: $author$project$Main$UrlChanged, c7: $author$project$Main$LinkClicked, df: $author$project$Main$subscriptions, dk: $author$project$Main$update, dl: $author$project$Main$view});
_Platform_export({'Main':{'init':$author$project$Main$main(
	A2(
		$elm$json$Json$Decode$andThen,
		function (width) {
			return A2(
				$elm$json$Json$Decode$andThen,
				function (seed) {
					return $elm$json$Json$Decode$succeed(
						{bC: seed, bK: width});
				},
				A2($elm$json$Json$Decode$field, 'seed', $elm$json$Json$Decode$int));
		},
		A2($elm$json$Json$Decode$field, 'width', $elm$json$Json$Decode$int)))(0)}});}(this));