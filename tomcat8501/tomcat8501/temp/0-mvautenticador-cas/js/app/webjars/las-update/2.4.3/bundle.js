!function(e){function r(e,r,o){return 4===arguments.length?t.apply(this,arguments):void n(e,{declarative:!0,deps:r,declare:o})}function t(e,r,t,o){n(e,{declarative:!1,deps:r,executingRequire:t,execute:o})}function n(e,r){r.name=e,e in v||(v[e]=r),r.normalizedDeps=r.deps}function o(e,r){if(r[e.groupIndex]=r[e.groupIndex]||[],-1==g.call(r[e.groupIndex],e)){r[e.groupIndex].push(e);for(var t=0,n=e.normalizedDeps.length;n>t;t++){var a=e.normalizedDeps[t],u=v[a];if(u&&!u.evaluated){var d=e.groupIndex+(u.declarative!=e.declarative);if(void 0===u.groupIndex||u.groupIndex<d){if(void 0!==u.groupIndex&&(r[u.groupIndex].splice(g.call(r[u.groupIndex],u),1),0==r[u.groupIndex].length))throw new TypeError("Mixed dependency cycle detected");u.groupIndex=d}o(u,r)}}}}function a(e){var r=v[e];r.groupIndex=0;var t=[];o(r,t);for(var n=!!r.declarative==t.length%2,a=t.length-1;a>=0;a--){for(var u=t[a],i=0;i<u.length;i++){var s=u[i];n?d(s):l(s)}n=!n}}function u(e){return y[e]||(y[e]={name:e,dependencies:[],exports:{},importers:[]})}function d(r){if(!r.module){var t=r.module=u(r.name),n=r.module.exports,o=r.declare.call(e,function(e,r){if(t.locked=!0,"object"==typeof e)for(var o in e)n[o]=e[o];else n[e]=r;for(var a=0,u=t.importers.length;u>a;a++){var d=t.importers[a];if(!d.locked)for(var i=0;i<d.dependencies.length;++i)d.dependencies[i]===t&&d.setters[i](n)}return t.locked=!1,r},{id:r.name});t.setters=o.setters,t.execute=o.execute;for(var a=0,i=r.normalizedDeps.length;i>a;a++){var l,s=r.normalizedDeps[a],c=v[s],f=y[s];f?l=f.exports:c&&!c.declarative?l=c.esModule:c?(d(c),f=c.module,l=f.exports):l=p(s),f&&f.importers?(f.importers.push(t),t.dependencies.push(f)):t.dependencies.push(null),t.setters[a]&&t.setters[a](l)}}}function i(e){var r,t=v[e];if(t)t.declarative?f(e,[]):t.evaluated||l(t),r=t.module.exports;else if(r=p(e),!r)throw new Error("Unable to load dependency "+e+".");return(!t||t.declarative)&&r&&r.__useDefault?r["default"]:r}function l(r){if(!r.module){var t={},n=r.module={exports:t,id:r.name};if(!r.executingRequire)for(var o=0,a=r.normalizedDeps.length;a>o;o++){var u=r.normalizedDeps[o],d=v[u];d&&l(d)}r.evaluated=!0;var c=r.execute.call(e,function(e){for(var t=0,n=r.deps.length;n>t;t++)if(r.deps[t]==e)return i(r.normalizedDeps[t]);throw new TypeError("Module "+e+" not declared as a dependency.")},t,n);void 0!==c&&(n.exports=c),t=n.exports,t&&t.__esModule?r.esModule=t:r.esModule=s(t)}}function s(r){var t={};if(("object"==typeof r||"function"==typeof r)&&r!==e)if(m)for(var n in r)"default"!==n&&c(t,r,n);else{var o=r&&r.hasOwnProperty;for(var n in r)"default"===n||o&&!r.hasOwnProperty(n)||(t[n]=r[n])}return t["default"]=r,x(t,"__useDefault",{value:!0}),t}function c(e,r,t){try{var n;(n=Object.getOwnPropertyDescriptor(r,t))&&x(e,t,n)}catch(o){return e[t]=r[t],!1}}function f(r,t){var n=v[r];if(n&&!n.evaluated&&n.declarative){t.push(r);for(var o=0,a=n.normalizedDeps.length;a>o;o++){var u=n.normalizedDeps[o];-1==g.call(t,u)&&(v[u]?f(u,t):p(u))}n.evaluated||(n.evaluated=!0,n.module.execute.call(e))}}function p(e){if(I[e])return I[e];if("@node/"==e.substr(0,6))return I[e]=s(D(e.substr(6)));var r=v[e];if(!r)throw"Module "+e+" not present.";return a(e),f(e,[]),v[e]=void 0,r.declarative&&x(r.module.exports,"__esModule",{value:!0}),I[e]=r.declarative?r.module.exports:r.esModule}var v={},g=Array.prototype.indexOf||function(e){for(var r=0,t=this.length;t>r;r++)if(this[r]===e)return r;return-1},m=!0;try{Object.getOwnPropertyDescriptor({a:0},"a")}catch(h){m=!1}var x;!function(){try{Object.defineProperty({},"a",{})&&(x=Object.defineProperty)}catch(e){x=function(e,r,t){try{e[r]=t.value||t.get.call(e)}catch(n){}}}}();var y={},D="undefined"!=typeof System&&System._nodeRequire||"undefined"!=typeof require&&"undefined"!=typeof require.resolve&&"undefined"!=typeof process&&process.platform&&require,I={"@empty":{}};return function(e,n,o,a){return function(u){u(function(u){for(var d={_nodeRequire:D,register:r,registerDynamic:t,get:p,set:function(e,r){I[e]=r},newModule:function(e){return e}},i=0;i<n.length;i++)(function(e,r){r&&r.__esModule?I[e]=r:I[e]=s(r)})(n[i],arguments[i]);a(d);var l=p(e[0]);if(e.length>1)for(var i=1;i<e.length;i++)p(e[i]);return o?l["default"]:l})}}}("undefined"!=typeof self?self:global)

(["1"], [], true, function($__System) {
var require = this.require, exports = this.exports, module = this.module;
!function(e){function n(e,n){e=e.replace(l,"");var r=e.match(u),t=(r[1].split(",")[n]||"require").replace(s,""),i=p[t]||(p[t]=new RegExp(a+t+f,"g"));i.lastIndex=0;for(var o,c=[];o=i.exec(e);)c.push(o[2]||o[3]);return c}function r(e,n,t,o){if("object"==typeof e&&!(e instanceof Array))return r.apply(null,Array.prototype.splice.call(arguments,1,arguments.length-1));if("string"==typeof e&&"function"==typeof n&&(e=[e]),!(e instanceof Array)){if("string"==typeof e){var l=i.get(e);return l.__useDefault?l["default"]:l}throw new TypeError("Invalid require")}for(var a=[],f=0;f<e.length;f++)a.push(i["import"](e[f],o));Promise.all(a).then(function(e){n&&n.apply(null,e)},t)}function t(t,l,a){"string"!=typeof t&&(a=l,l=t,t=null),l instanceof Array||(a=l,l=["require","exports","module"].splice(0,a.length)),"function"!=typeof a&&(a=function(e){return function(){return e}}(a)),void 0===l[l.length-1]&&l.pop();var f,u,s;-1!=(f=o.call(l,"require"))&&(l.splice(f,1),t||(l=l.concat(n(a.toString(),f)))),-1!=(u=o.call(l,"exports"))&&l.splice(u,1),-1!=(s=o.call(l,"module"))&&l.splice(s,1);var p={name:t,deps:l,execute:function(n,t,o){for(var p=[],c=0;c<l.length;c++)p.push(n(l[c]));o.uri=o.id,o.config=function(){},-1!=s&&p.splice(s,0,o),-1!=u&&p.splice(u,0,t),-1!=f&&p.splice(f,0,function(e,t,l){return"string"==typeof e&&"function"!=typeof t?n(e):r.call(i,e,t,l,o.id)});var d=a.apply(-1==u?e:t,p);return"undefined"==typeof d&&o&&(d=o.exports),"undefined"!=typeof d?d:void 0}};if(t)c.anonDefine||c.isBundle?c.anonDefine&&c.anonDefine.name&&(c.anonDefine=null):c.anonDefine=p,c.isBundle=!0,i.registerDynamic(p.name,p.deps,!1,p.execute);else{if(c.anonDefine&&!c.anonDefine.name)throw new Error("Multiple anonymous defines in module "+t);c.anonDefine=p}}var i=$__System,o=Array.prototype.indexOf||function(e){for(var n=0,r=this.length;r>n;n++)if(this[n]===e)return n;return-1},l=/(\/\*([\s\S]*?)\*\/|([^:]|^)\/\/(.*)$)/gm,a="(?:^|[^$_a-zA-Z\\xA0-\\uFFFF.])",f="\\s*\\(\\s*(\"([^\"]+)\"|'([^']+)')\\s*\\)",u=/\(([^\)]*)\)/,s=/^\s+|\s+$/g,p={};t.amd={};var c={isBundle:!1,anonDefine:null};i.amdDefine=t,i.amdRequire=r}("undefined"!=typeof self?self:global);
(function() {
var define = $__System.amdDefine;
;
(function(factory) {
  var registeredInModuleLoader = false;
  if (typeof define === 'function' && define.amd) {
    define("2", [], factory);
    registeredInModuleLoader = true;
  }
  if (typeof exports === 'object') {
    module.exports = factory();
    registeredInModuleLoader = true;
  }
  if (!registeredInModuleLoader) {
    var OldCookies = window.Cookies;
    var api = window.Cookies = factory();
    api.noConflict = function() {
      window.Cookies = OldCookies;
      return api;
    };
  }
}(function() {
  function extend() {
    var i = 0;
    var result = {};
    for (; i < arguments.length; i++) {
      var attributes = arguments[i];
      for (var key in attributes) {
        result[key] = attributes[key];
      }
    }
    return result;
  }
  function init(converter) {
    function api(key, value, attributes) {
      var result;
      if (typeof document === 'undefined') {
        return;
      }
      if (arguments.length > 1) {
        attributes = extend({path: '/'}, api.defaults, attributes);
        if (typeof attributes.expires === 'number') {
          var expires = new Date();
          expires.setMilliseconds(expires.getMilliseconds() + attributes.expires * 864e+5);
          attributes.expires = expires;
        }
        attributes.expires = attributes.expires ? attributes.expires.toUTCString() : '';
        try {
          result = JSON.stringify(value);
          if (/^[\{\[]/.test(result)) {
            value = result;
          }
        } catch (e) {}
        if (!converter.write) {
          value = encodeURIComponent(String(value)).replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g, decodeURIComponent);
        } else {
          value = converter.write(value, key);
        }
        key = encodeURIComponent(String(key));
        key = key.replace(/%(23|24|26|2B|5E|60|7C)/g, decodeURIComponent);
        key = key.replace(/[\(\)]/g, escape);
        var stringifiedAttributes = '';
        for (var attributeName in attributes) {
          if (!attributes[attributeName]) {
            continue;
          }
          stringifiedAttributes += '; ' + attributeName;
          if (attributes[attributeName] === true) {
            continue;
          }
          stringifiedAttributes += '=' + attributes[attributeName];
        }
        return (document.cookie = key + '=' + value + stringifiedAttributes);
      }
      if (!key) {
        result = {};
      }
      var cookies = document.cookie ? document.cookie.split('; ') : [];
      var rdecode = /(%[0-9A-Z]{2})+/g;
      var i = 0;
      for (; i < cookies.length; i++) {
        var parts = cookies[i].split('=');
        var cookie = parts.slice(1).join('=');
        if (!this.json && cookie.charAt(0) === '"') {
          cookie = cookie.slice(1, -1);
        }
        try {
          var name = parts[0].replace(rdecode, decodeURIComponent);
          cookie = converter.read ? converter.read(cookie, name) : converter(cookie, name) || cookie.replace(rdecode, decodeURIComponent);
          if (this.json) {
            try {
              cookie = JSON.parse(cookie);
            } catch (e) {}
          }
          if (key === name) {
            result = cookie;
            break;
          }
          if (!key) {
            result[name] = cookie;
          }
        } catch (e) {}
      }
      return result;
    }
    api.set = api;
    api.get = function(key) {
      return api.call(api, key);
    };
    api.getJSON = function() {
      return api.apply({json: true}, [].slice.call(arguments));
    };
    api.defaults = {};
    api.remove = function(key, attributes) {
      api(key, '', extend(attributes, {expires: -1}));
    };
    api.withConverter = init;
    return api;
  }
  return init(function() {});
}));

})();
(function() {
var define = $__System.amdDefine;
define("3", ["require", "exports", "4", "2", "5"], function(require, exports, tslib_1, Cookies, context_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var CookieStorage = (function() {
    function CookieStorage() {}
    CookieStorage_1 = CookieStorage;
    CookieStorage.prototype.set = function(key, value) {
      Cookies.set(key, value);
      return this;
    };
    CookieStorage.prototype.get = function(key) {
      return Cookies.get(key);
    };
    CookieStorage.prototype.delete = function(key) {
      Cookies.remove(key);
      return this;
    };
    CookieStorage.getInstance = function() {
      if (!CookieStorage_1.instance) {
        CookieStorage_1.instance = new CookieStorage_1();
      }
      return CookieStorage_1.instance;
    };
    CookieStorage.instance = null;
    CookieStorage = CookieStorage_1 = tslib_1.__decorate([context_1.injectable()], CookieStorage);
    return CookieStorage;
    var CookieStorage_1;
  }());
  exports.CookieStorage = CookieStorage;
});

})();
(function() {
var define = $__System.amdDefine;
define("6", ["require", "exports"], function(require, exports) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var UUIDUtils = (function() {
    function UUIDUtils() {}
    UUIDUtils.generate = function() {
      function rand(length) {
        if (length === void 0) {
          length = 4;
        }
        return ((1 + Math.random()) * 0x10000 | 0).toString(16).substring(5 - length);
      }
      function randblock(n) {
        var r = "";
        for (var i = 0; i < n; i++) {
          r += rand(4);
        }
        return r;
      }
      return randblock(2) + "-" + rand(4) + "-4" + rand(3) + "-a" + rand(3) + "-" + randblock(3);
    };
    UUIDUtils.test = function(uuid) {
      return uuid && !!uuid.match(this.REGEXP);
    };
    UUIDUtils.REGEXP = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
    return UUIDUtils;
  }());
  exports.UUIDUtils = UUIDUtils;
});

})();
$__System.registerDynamic('7', ['8', '9'], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  var _extends = Object.assign || function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }return target;
  };

  var _EventEmitter2 = $__require('8');

  var _EventEmitter3 = _interopRequireDefault(_EventEmitter2);

  var _utils = $__require('9');

  var utils = _interopRequireWildcard(_utils);

  function _interopRequireWildcard(obj) {
    if (obj && obj.__esModule) {
      return obj;
    } else {
      var newObj = {};if (obj != null) {
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) newObj[key] = obj[key];
        }
      }newObj.default = obj;return newObj;
    }
  }

  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }

  function _defaults(obj, defaults) {
    var keys = Object.getOwnPropertyNames(defaults);for (var i = 0; i < keys.length; i++) {
      var key = keys[i];var value = Object.getOwnPropertyDescriptor(defaults, key);if (value && value.configurable && obj[key] === undefined) {
        Object.defineProperty(obj, key, value);
      }
    }return obj;
  }

  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  function _possibleConstructorReturn(self, call) {
    if (!self) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }return call && (typeof call === "object" || typeof call === "function") ? call : self;
  }

  function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
    }subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : _defaults(subClass, superClass);
  }

  var ResourceStore = function (_EventEmitter) {
    _inherits(ResourceStore, _EventEmitter);

    function ResourceStore() {
      var data = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : { ns: ['translation'], defaultNS: 'translation' };

      _classCallCheck(this, ResourceStore);

      var _this = _possibleConstructorReturn(this, _EventEmitter.call(this));

      _this.data = data;
      _this.options = options;
      return _this;
    }

    ResourceStore.prototype.addNamespaces = function addNamespaces(ns) {
      if (this.options.ns.indexOf(ns) < 0) {
        this.options.ns.push(ns);
      }
    };

    ResourceStore.prototype.removeNamespaces = function removeNamespaces(ns) {
      var index = this.options.ns.indexOf(ns);
      if (index > -1) {
        this.options.ns.splice(index, 1);
      }
    };

    ResourceStore.prototype.getResource = function getResource(lng, ns, key) {
      var options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};

      var keySeparator = options.keySeparator || this.options.keySeparator;
      if (keySeparator === undefined) keySeparator = '.';

      var path = [lng, ns];
      if (key && typeof key !== 'string') path = path.concat(key);
      if (key && typeof key === 'string') path = path.concat(keySeparator ? key.split(keySeparator) : key);

      if (lng.indexOf('.') > -1) {
        path = lng.split('.');
      }

      return utils.getPath(this.data, path);
    };

    ResourceStore.prototype.addResource = function addResource(lng, ns, key, value) {
      var options = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : { silent: false };

      var keySeparator = this.options.keySeparator;
      if (keySeparator === undefined) keySeparator = '.';

      var path = [lng, ns];
      if (key) path = path.concat(keySeparator ? key.split(keySeparator) : key);

      if (lng.indexOf('.') > -1) {
        path = lng.split('.');
        value = ns;
        ns = path[1];
      }

      this.addNamespaces(ns);

      utils.setPath(this.data, path, value);

      if (!options.silent) this.emit('added', lng, ns, key, value);
    };

    ResourceStore.prototype.addResources = function addResources(lng, ns, resources) {
      for (var m in resources) {
        if (typeof resources[m] === 'string') this.addResource(lng, ns, m, resources[m], { silent: true });
      }
      this.emit('added', lng, ns, resources);
    };

    ResourceStore.prototype.addResourceBundle = function addResourceBundle(lng, ns, resources, deep, overwrite) {
      var path = [lng, ns];
      if (lng.indexOf('.') > -1) {
        path = lng.split('.');
        deep = resources;
        resources = ns;
        ns = path[1];
      }

      this.addNamespaces(ns);

      var pack = utils.getPath(this.data, path) || {};

      if (deep) {
        utils.deepExtend(pack, resources, overwrite);
      } else {
        pack = _extends({}, pack, resources);
      }

      utils.setPath(this.data, path, pack);

      this.emit('added', lng, ns, resources);
    };

    ResourceStore.prototype.removeResourceBundle = function removeResourceBundle(lng, ns) {
      if (this.hasResourceBundle(lng, ns)) {
        delete this.data[lng][ns];
      }
      this.removeNamespaces(ns);

      this.emit('removed', lng, ns);
    };

    ResourceStore.prototype.hasResourceBundle = function hasResourceBundle(lng, ns) {
      return this.getResource(lng, ns) !== undefined;
    };

    ResourceStore.prototype.getResourceBundle = function getResourceBundle(lng, ns) {
      if (!ns) ns = this.options.defaultNS;

      // TODO: COMPATIBILITY remove extend in v2.1.0
      if (this.options.compatibilityAPI === 'v1') return _extends({}, this.getResource(lng, ns));

      return this.getResource(lng, ns);
    };

    ResourceStore.prototype.toJSON = function toJSON() {
      return this.data;
    };

    return ResourceStore;
  }(_EventEmitter3.default);

  exports.default = ResourceStore;
});
$__System.registerDynamic("a", ["b", "8", "c", "d", "9"], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  var _extends = Object.assign || function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }return target;
  };

  var _typeof = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function (obj) {
    return typeof obj;
  } : function (obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };

  var _logger = $__require("b");

  var _logger2 = _interopRequireDefault(_logger);

  var _EventEmitter2 = $__require("8");

  var _EventEmitter3 = _interopRequireDefault(_EventEmitter2);

  var _postProcessor = $__require("c");

  var _postProcessor2 = _interopRequireDefault(_postProcessor);

  var _v = $__require("d");

  var compat = _interopRequireWildcard(_v);

  var _utils = $__require("9");

  var utils = _interopRequireWildcard(_utils);

  function _interopRequireWildcard(obj) {
    if (obj && obj.__esModule) {
      return obj;
    } else {
      var newObj = {};if (obj != null) {
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) newObj[key] = obj[key];
        }
      }newObj.default = obj;return newObj;
    }
  }

  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }

  function _defaults(obj, defaults) {
    var keys = Object.getOwnPropertyNames(defaults);for (var i = 0; i < keys.length; i++) {
      var key = keys[i];var value = Object.getOwnPropertyDescriptor(defaults, key);if (value && value.configurable && obj[key] === undefined) {
        Object.defineProperty(obj, key, value);
      }
    }return obj;
  }

  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  function _possibleConstructorReturn(self, call) {
    if (!self) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }return call && (typeof call === "object" || typeof call === "function") ? call : self;
  }

  function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
    }subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : _defaults(subClass, superClass);
  }

  var Translator = function (_EventEmitter) {
    _inherits(Translator, _EventEmitter);

    function Translator(services) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

      _classCallCheck(this, Translator);

      var _this = _possibleConstructorReturn(this, _EventEmitter.call(this));

      utils.copy(['resourceStore', 'languageUtils', 'pluralResolver', 'interpolator', 'backendConnector'], services, _this);

      _this.options = options;
      _this.logger = _logger2.default.create('translator');
      return _this;
    }

    Translator.prototype.changeLanguage = function changeLanguage(lng) {
      if (lng) this.language = lng;
    };

    Translator.prototype.exists = function exists(key) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : { interpolation: {} };

      if (this.options.compatibilityAPI === 'v1') {
        options = compat.convertTOptions(options);
      }

      return this.resolve(key, options) !== undefined;
    };

    Translator.prototype.extractFromKey = function extractFromKey(key, options) {
      var nsSeparator = options.nsSeparator || this.options.nsSeparator;
      if (nsSeparator === undefined) nsSeparator = ':';

      var namespaces = options.ns || this.options.defaultNS;
      if (nsSeparator && key.indexOf(nsSeparator) > -1) {
        var parts = key.split(nsSeparator);
        namespaces = parts[0];
        key = parts[1];
      }
      if (typeof namespaces === 'string') namespaces = [namespaces];

      return {
        key: key,
        namespaces: namespaces
      };
    };

    Translator.prototype.translate = function translate(keys) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

      if ((typeof options === 'undefined' ? 'undefined' : _typeof(options)) !== 'object') {
        options = this.options.overloadTranslationOptionHandler(arguments);
      } else if (this.options.compatibilityAPI === 'v1') {
        options = compat.convertTOptions(options);
      }

      // non valid keys handling
      if (keys === undefined || keys === null || keys === '') return '';
      if (typeof keys === 'number') keys = String(keys);
      if (typeof keys === 'string') keys = [keys];

      // return key on CIMode
      var lng = options.lng || this.language;
      if (lng && lng.toLowerCase() === 'cimode') return keys[keys.length - 1];

      // separators
      var keySeparator = options.keySeparator || this.options.keySeparator || '.';

      // get namespace(s)

      var _extractFromKey = this.extractFromKey(keys[keys.length - 1], options),
          key = _extractFromKey.key,
          namespaces = _extractFromKey.namespaces;

      var namespace = namespaces[namespaces.length - 1];

      // resolve from store
      var res = this.resolve(keys, options);

      var resType = Object.prototype.toString.apply(res);
      var noObject = ['[object Number]', '[object Function]', '[object RegExp]'];
      var joinArrays = options.joinArrays !== undefined ? options.joinArrays : this.options.joinArrays;

      // object
      if (res && typeof res !== 'string' && noObject.indexOf(resType) < 0 && !(joinArrays && resType === '[object Array]')) {
        if (!options.returnObjects && !this.options.returnObjects) {
          this.logger.warn('accessing an object - but returnObjects options is not enabled!');
          return this.options.returnedObjectHandler ? this.options.returnedObjectHandler(key, res, options) : 'key \'' + key + ' (' + this.language + ')\' returned an object instead of string.';
        }

        var copy = resType === '[object Array]' ? [] : {}; // apply child translation on a copy

        for (var m in res) {
          copy[m] = this.translate('' + key + keySeparator + m, _extends({ joinArrays: false, ns: namespaces }, options));
        }
        res = copy;
      }
      // array special treatment
      else if (joinArrays && resType === '[object Array]') {
          res = res.join(joinArrays);
          if (res) res = this.extendTranslation(res, key, options);
        }
        // string, empty or null
        else {
            var usedDefault = false,
                usedKey = false;

            // fallback value
            if (!this.isValidLookup(res) && options.defaultValue !== undefined) {
              usedDefault = true;
              res = options.defaultValue;
            }
            if (!this.isValidLookup(res)) {
              usedKey = true;
              res = key;
            }

            // save missing
            if (usedKey || usedDefault) {
              this.logger.log('missingKey', lng, namespace, key, res);

              var lngs = [];
              var fallbackLngs = this.languageUtils.getFallbackCodes(this.options.fallbackLng, options.lng || this.language);
              if (this.options.saveMissingTo === 'fallback' && fallbackLngs && fallbackLngs[0]) {
                for (var i = 0; i < fallbackLngs.length; i++) {
                  lngs.push(fallbackLngs[i]);
                }
              } else if (this.options.saveMissingTo === 'all') {
                lngs = this.languageUtils.toResolveHierarchy(options.lng || this.language);
              } else {
                //(this.options.saveMissingTo === 'current' || (this.options.saveMissingTo === 'fallback' && this.options.fallbackLng[0] === false) ) {
                lngs.push(options.lng || this.language);
              }

              if (this.options.saveMissing) {
                if (this.options.missingKeyHandler) {
                  this.options.missingKeyHandler(lngs, namespace, key, res);
                } else if (this.backendConnector && this.backendConnector.saveMissing) {
                  this.backendConnector.saveMissing(lngs, namespace, key, res);
                }
              }

              this.emit('missingKey', lngs, namespace, key, res);
            }

            // extend
            res = this.extendTranslation(res, key, options);

            // append namespace if still key
            if (usedKey && res === key && this.options.appendNamespaceToMissingKey) res = namespace + ':' + key;

            // parseMissingKeyHandler
            if (usedKey && this.options.parseMissingKeyHandler) res = this.options.parseMissingKeyHandler(res);
          }

      // return
      return res;
    };

    Translator.prototype.extendTranslation = function extendTranslation(res, key, options) {
      var _this2 = this;

      if (options.interpolation) this.interpolator.init(_extends({}, options, { interpolation: _extends({}, this.options.interpolation, options.interpolation) }));

      // interpolate
      var data = options.replace && typeof options.replace !== 'string' ? options.replace : options;
      if (this.options.interpolation.defaultVariables) data = _extends({}, this.options.interpolation.defaultVariables, data);
      res = this.interpolator.interpolate(res, data, this.language);

      // nesting
      res = this.interpolator.nest(res, function () {
        for (var _len = arguments.length, args = Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }

        return _this2.translate.apply(_this2, args);
      }, options);

      if (options.interpolation) this.interpolator.reset();

      // post process
      var postProcess = options.postProcess || this.options.postProcess;
      var postProcessorNames = typeof postProcess === 'string' ? [postProcess] : postProcess;

      if (res !== undefined && postProcessorNames && postProcessorNames.length && options.applyPostProcessor !== false) {
        res = _postProcessor2.default.handle(postProcessorNames, res, key, options, this);
      }

      return res;
    };

    Translator.prototype.resolve = function resolve(keys) {
      var _this3 = this;

      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

      var found = void 0;

      if (typeof keys === 'string') keys = [keys];

      // forEach possible key
      keys.forEach(function (k) {
        if (_this3.isValidLookup(found)) return;

        var _extractFromKey2 = _this3.extractFromKey(k, options),
            key = _extractFromKey2.key,
            namespaces = _extractFromKey2.namespaces;

        if (_this3.options.fallbackNS) namespaces = namespaces.concat(_this3.options.fallbackNS);

        var needsPluralHandling = options.count !== undefined && typeof options.count !== 'string';
        var needsContextHandling = options.context !== undefined && typeof options.context === 'string' && options.context !== '';

        var codes = options.lngs ? options.lngs : _this3.languageUtils.toResolveHierarchy(options.lng || _this3.language);

        namespaces.forEach(function (ns) {
          if (_this3.isValidLookup(found)) return;

          codes.forEach(function (code) {
            if (_this3.isValidLookup(found)) return;

            var finalKey = key;
            var finalKeys = [finalKey];

            var pluralSuffix = void 0;
            if (needsPluralHandling) pluralSuffix = _this3.pluralResolver.getSuffix(code, options.count);

            // fallback for plural if context not found
            if (needsPluralHandling && needsContextHandling) finalKeys.push(finalKey + pluralSuffix);

            // get key for context if needed
            if (needsContextHandling) finalKeys.push(finalKey += '' + _this3.options.contextSeparator + options.context);

            // get key for plural if needed
            if (needsPluralHandling) finalKeys.push(finalKey += pluralSuffix);

            // iterate over finalKeys starting with most specific pluralkey (-> contextkey only) -> singularkey only
            var possibleKey = void 0;
            while (possibleKey = finalKeys.pop()) {
              if (_this3.isValidLookup(found)) continue;
              found = _this3.getResource(code, ns, possibleKey, options);
            }
          });
        });
      });

      return found;
    };

    Translator.prototype.isValidLookup = function isValidLookup(res) {
      return res !== undefined && !(!this.options.returnNull && res === null) && !(!this.options.returnEmptyString && res === '');
    };

    Translator.prototype.getResource = function getResource(code, ns, key) {
      var options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};

      return this.resourceStore.getResource(code, ns, key, options);
    };

    return Translator;
  }(_EventEmitter3.default);

  exports.default = Translator;
});
$__System.registerDynamic('e', ['b'], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  var _logger = $__require('b');

  var _logger2 = _interopRequireDefault(_logger);

  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }

  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  var LanguageUtil = function () {
    function LanguageUtil(options) {
      _classCallCheck(this, LanguageUtil);

      this.options = options;

      this.whitelist = this.options.whitelist || false;
      this.logger = _logger2.default.create('languageUtils');
    }

    LanguageUtil.prototype.getLanguagePartFromCode = function getLanguagePartFromCode(code) {
      if (code.indexOf('-') < 0) return code;

      var specialCases = ['NB-NO', 'NN-NO', 'nb-NO', 'nn-NO', 'nb-no', 'nn-no'];
      var p = code.split('-');
      return this.formatLanguageCode(specialCases.indexOf(code) > -1 ? p[1].toLowerCase() : p[0]);
    };

    LanguageUtil.prototype.getScriptPartFromCode = function getScriptPartFromCode(code) {
      if (code.indexOf('-') < 0) return null;

      var p = code.split('-');
      if (p.length === 2) return null;
      p.pop();
      return this.formatLanguageCode(p.join('-'));
    };

    LanguageUtil.prototype.getLanguagePartFromCode = function getLanguagePartFromCode(code) {
      if (code.indexOf('-') < 0) return code;

      var specialCases = ['NB-NO', 'NN-NO', 'nb-NO', 'nn-NO', 'nb-no', 'nn-no'];
      var p = code.split('-');
      return this.formatLanguageCode(specialCases.indexOf(code) > -1 ? p[1].toLowerCase() : p[0]);
    };

    LanguageUtil.prototype.formatLanguageCode = function formatLanguageCode(code) {
      // http://www.iana.org/assignments/language-tags/language-tags.xhtml
      if (typeof code === 'string' && code.indexOf('-') > -1) {
        var specialCases = ['hans', 'hant', 'latn', 'cyrl', 'cans', 'mong', 'arab'];
        var p = code.split('-');

        if (this.options.lowerCaseLng) {
          p = p.map(function (part) {
            return part.toLowerCase();
          });
        } else if (p.length === 2) {
          p[0] = p[0].toLowerCase();
          p[1] = p[1].toUpperCase();

          if (specialCases.indexOf(p[1].toLowerCase()) > -1) p[1] = capitalize(p[1].toLowerCase());
        } else if (p.length === 3) {
          p[0] = p[0].toLowerCase();

          // if lenght 2 guess it's a country
          if (p[1].length === 2) p[1] = p[1].toUpperCase();
          if (p[0] !== 'sgn' && p[2].length === 2) p[2] = p[2].toUpperCase();

          if (specialCases.indexOf(p[1].toLowerCase()) > -1) p[1] = capitalize(p[1].toLowerCase());
          if (specialCases.indexOf(p[2].toLowerCase()) > -1) p[2] = capitalize(p[2].toLowerCase());
        }

        return p.join('-');
      } else {
        return this.options.cleanCode || this.options.lowerCaseLng ? code.toLowerCase() : code;
      }
    };

    LanguageUtil.prototype.isWhitelisted = function isWhitelisted(code, exactMatch) {
      if (this.options.load === 'languageOnly' || this.options.nonExplicitWhitelist && !exactMatch) {
        code = this.getLanguagePartFromCode(code);
      }
      return !this.whitelist || !this.whitelist.length || this.whitelist.indexOf(code) > -1 ? true : false;
    };

    LanguageUtil.prototype.getFallbackCodes = function getFallbackCodes(fallbacks, code) {
      if (!fallbacks) return [];
      if (typeof fallbacks === 'string') fallbacks = [fallbacks];
      if (Object.prototype.toString.apply(fallbacks) === '[object Array]') return fallbacks;

      // asume we have an object defining fallbacks
      var found = fallbacks[code];
      if (!found) found = fallbacks[this.getScriptPartFromCode(code)];
      if (!found) found = fallbacks[this.formatLanguageCode(code)];
      if (!found) found = fallbacks.default;

      return found || [];
    };

    LanguageUtil.prototype.toResolveHierarchy = function toResolveHierarchy(code, fallbackCode) {
      var _this = this;

      var fallbackCodes = this.getFallbackCodes(fallbackCode || this.options.fallbackLng || [], code);

      var codes = [];
      var addCode = function addCode(code) {
        var exactMatch = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;

        if (!code) return;
        if (_this.isWhitelisted(code, exactMatch)) {
          codes.push(code);
        } else {
          _this.logger.warn('rejecting non-whitelisted language code: ' + code);
        }
      };

      if (typeof code === 'string' && code.indexOf('-') > -1) {
        if (this.options.load !== 'languageOnly') addCode(this.formatLanguageCode(code), true);
        if (this.options.load !== 'languageOnly' && this.options.load !== 'currentOnly') addCode(this.getScriptPartFromCode(code), true);
        if (this.options.load !== 'currentOnly') addCode(this.getLanguagePartFromCode(code));
      } else if (typeof code === 'string') {
        addCode(this.formatLanguageCode(code));
      }

      fallbackCodes.forEach(function (fc) {
        if (codes.indexOf(fc) < 0) addCode(_this.formatLanguageCode(fc));
      });

      return codes;
    };

    return LanguageUtil;
  }();

  ;

  exports.default = LanguageUtil;
});
$__System.registerDynamic("f", ["b"], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  var _typeof = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function (obj) {
    return typeof obj;
  } : function (obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };

  var _logger = $__require("b");

  var _logger2 = _interopRequireDefault(_logger);

  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }

  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  // definition http://translate.sourceforge.net/wiki/l10n/pluralforms
  /* eslint-disable */
  var sets = [{ lngs: ['ach', 'ak', 'am', 'arn', 'br', 'fil', 'gun', 'ln', 'mfe', 'mg', 'mi', 'oc', 'tg', 'ti', 'tr', 'uz', 'wa'], nr: [1, 2], fc: 1 }, { lngs: ['af', 'an', 'ast', 'az', 'bg', 'bn', 'ca', 'da', 'de', 'dev', 'el', 'en', 'eo', 'es', 'es_ar', 'et', 'eu', 'fi', 'fo', 'fur', 'fy', 'gl', 'gu', 'ha', 'he', 'hi', 'hu', 'hy', 'ia', 'it', 'kn', 'ku', 'lb', 'mai', 'ml', 'mn', 'mr', 'nah', 'nap', 'nb', 'ne', 'nl', 'nn', 'no', 'nso', 'pa', 'pap', 'pms', 'ps', 'pt', 'pt_br', 'rm', 'sco', 'se', 'si', 'so', 'son', 'sq', 'sv', 'sw', 'ta', 'te', 'tk', 'ur', 'yo'], nr: [1, 2], fc: 2 }, { lngs: ['ay', 'bo', 'cgg', 'fa', 'id', 'ja', 'jbo', 'ka', 'kk', 'km', 'ko', 'ky', 'lo', 'ms', 'sah', 'su', 'th', 'tt', 'ug', 'vi', 'wo', 'zh'], nr: [1], fc: 3 }, { lngs: ['be', 'bs', 'dz', 'hr', 'ru', 'sr', 'uk'], nr: [1, 2, 5], fc: 4 }, { lngs: ['ar'], nr: [0, 1, 2, 3, 11, 100], fc: 5 }, { lngs: ['cs', 'sk'], nr: [1, 2, 5], fc: 6 }, { lngs: ['csb', 'pl'], nr: [1, 2, 5], fc: 7 }, { lngs: ['cy'], nr: [1, 2, 3, 8], fc: 8 }, { lngs: ['fr'], nr: [1, 2], fc: 9 }, { lngs: ['ga'], nr: [1, 2, 3, 7, 11], fc: 10 }, { lngs: ['gd'], nr: [1, 2, 3, 20], fc: 11 }, { lngs: ['is'], nr: [1, 2], fc: 12 }, { lngs: ['jv'], nr: [0, 1], fc: 13 }, { lngs: ['kw'], nr: [1, 2, 3, 4], fc: 14 }, { lngs: ['lt'], nr: [1, 2, 10], fc: 15 }, { lngs: ['lv'], nr: [1, 2, 0], fc: 16 }, { lngs: ['mk'], nr: [1, 2], fc: 17 }, { lngs: ['mnk'], nr: [0, 1, 2], fc: 18 }, { lngs: ['mt'], nr: [1, 2, 11, 20], fc: 19 }, { lngs: ['or'], nr: [2, 1], fc: 2 }, { lngs: ['ro'], nr: [1, 2, 20], fc: 20 }, { lngs: ['sl'], nr: [5, 1, 2, 3], fc: 21 }];

  var _rulesPluralsTypes = {
    1: function _(n) {
      return Number(n > 1);
    },
    2: function _(n) {
      return Number(n != 1);
    },
    3: function _(n) {
      return 0;
    },
    4: function _(n) {
      return Number(n % 10 == 1 && n % 100 != 11 ? 0 : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 1 : 2);
    },
    5: function _(n) {
      return Number(n === 0 ? 0 : n == 1 ? 1 : n == 2 ? 2 : n % 100 >= 3 && n % 100 <= 10 ? 3 : n % 100 >= 11 ? 4 : 5);
    },
    6: function _(n) {
      return Number(n == 1 ? 0 : n >= 2 && n <= 4 ? 1 : 2);
    },
    7: function _(n) {
      return Number(n == 1 ? 0 : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 1 : 2);
    },
    8: function _(n) {
      return Number(n == 1 ? 0 : n == 2 ? 1 : n != 8 && n != 11 ? 2 : 3);
    },
    9: function _(n) {
      return Number(n >= 2);
    },
    10: function _(n) {
      return Number(n == 1 ? 0 : n == 2 ? 1 : n < 7 ? 2 : n < 11 ? 3 : 4);
    },
    11: function _(n) {
      return Number(n == 1 || n == 11 ? 0 : n == 2 || n == 12 ? 1 : n > 2 && n < 20 ? 2 : 3);
    },
    12: function _(n) {
      return Number(n % 10 != 1 || n % 100 == 11);
    },
    13: function _(n) {
      return Number(n !== 0);
    },
    14: function _(n) {
      return Number(n == 1 ? 0 : n == 2 ? 1 : n == 3 ? 2 : 3);
    },
    15: function _(n) {
      return Number(n % 10 == 1 && n % 100 != 11 ? 0 : n % 10 >= 2 && (n % 100 < 10 || n % 100 >= 20) ? 1 : 2);
    },
    16: function _(n) {
      return Number(n % 10 == 1 && n % 100 != 11 ? 0 : n !== 0 ? 1 : 2);
    },
    17: function _(n) {
      return Number(n == 1 || n % 10 == 1 ? 0 : 1);
    },
    18: function _(n) {
      return Number(n == 0 ? 0 : n == 1 ? 1 : 2);
    },
    19: function _(n) {
      return Number(n == 1 ? 0 : n === 0 || n % 100 > 1 && n % 100 < 11 ? 1 : n % 100 > 10 && n % 100 < 20 ? 2 : 3);
    },
    20: function _(n) {
      return Number(n == 1 ? 0 : n === 0 || n % 100 > 0 && n % 100 < 20 ? 1 : 2);
    },
    21: function _(n) {
      return Number(n % 100 == 1 ? 1 : n % 100 == 2 ? 2 : n % 100 == 3 || n % 100 == 4 ? 3 : 0);
    }
  };
  /* eslint-enable */

  function createRules() {
    var l,
        rules = {};
    sets.forEach(function (set) {
      set.lngs.forEach(function (l) {
        return rules[l] = {
          numbers: set.nr,
          plurals: _rulesPluralsTypes[set.fc]
        };
      });
    });
    return rules;
  }

  var PluralResolver = function () {
    function PluralResolver(languageUtils) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

      _classCallCheck(this, PluralResolver);

      this.languageUtils = languageUtils;
      this.options = options;

      this.logger = _logger2.default.create('pluralResolver');

      this.rules = createRules();
    }

    PluralResolver.prototype.addRule = function addRule(lng, obj) {
      this.rules[lng] = obj;
    };

    PluralResolver.prototype.getRule = function getRule(code) {
      return this.rules[this.languageUtils.getLanguagePartFromCode(code)];
    };

    PluralResolver.prototype.needsPlural = function needsPlural(code) {
      var rule = this.getRule(code);

      return rule && rule.numbers.length <= 1 ? false : true;
    };

    PluralResolver.prototype.getSuffix = function getSuffix(code, count) {
      var _this = this;

      var rule = this.getRule(code);

      if (rule) {
        var _ret = function () {
          if (rule.numbers.length === 1) return {
            v: ''
          }; // only singular

          var idx = rule.noAbs ? rule.plurals(count) : rule.plurals(Math.abs(count));
          var suffix = rule.numbers[idx];

          // special treatment for lngs only having singular and plural
          if (rule.numbers.length === 2 && rule.numbers[0] === 1) {
            if (suffix === 2) {
              suffix = 'plural';
            } else if (suffix === 1) {
              suffix = '';
            }
          }

          var returnSuffix = function returnSuffix() {
            return _this.options.prepend && suffix.toString() ? _this.options.prepend + suffix.toString() : suffix.toString();
          };

          // COMPATIBILITY JSON
          // v1
          if (_this.options.compatibilityJSON === 'v1') {
            if (suffix === 1) return {
              v: ''
            };
            if (typeof suffix === 'number') return {
              v: '_plural_' + suffix.toString()
            };
            return {
              v: returnSuffix()
            };
          }
          // v2
          else if (_this.options.compatibilityJSON === 'v2' || rule.numbers.length === 2 && rule.numbers[0] === 1) {
              return {
                v: returnSuffix()
              };
            }
            // v3 - gettext index
            else if (rule.numbers.length === 2 && rule.numbers[0] === 1) {
                return {
                  v: returnSuffix()
                };
              }
          return {
            v: _this.options.prepend && idx.toString() ? _this.options.prepend + idx.toString() : idx.toString()
          };
        }();

        if ((typeof _ret === 'undefined' ? 'undefined' : _typeof(_ret)) === "object") return _ret.v;
      } else {
        this.logger.warn('no plural rule found for: ' + code);
        return '';
      }
    };

    return PluralResolver;
  }();

  ;

  exports.default = PluralResolver;
});
$__System.registerDynamic('10', ['9', 'b'], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  var _utils = $__require('9');

  var utils = _interopRequireWildcard(_utils);

  var _logger = $__require('b');

  var _logger2 = _interopRequireDefault(_logger);

  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }

  function _interopRequireWildcard(obj) {
    if (obj && obj.__esModule) {
      return obj;
    } else {
      var newObj = {};if (obj != null) {
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) newObj[key] = obj[key];
        }
      }newObj.default = obj;return newObj;
    }
  }

  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  var Interpolator = function () {
    function Interpolator() {
      var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

      _classCallCheck(this, Interpolator);

      this.logger = _logger2.default.create('interpolator');

      this.init(options, true);
    }

    Interpolator.prototype.init = function init() {
      var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var reset = arguments[1];

      if (reset) {
        this.options = options;
        this.format = options.interpolation && options.interpolation.format || function (value) {
          return value;
        };
        this.escape = options.interpolation && options.interpolation.escape || utils.escape;
      }
      if (!options.interpolation) options.interpolation = { escapeValue: true };

      var iOpts = options.interpolation;

      this.escapeValue = iOpts.escapeValue !== undefined ? iOpts.escapeValue : true;

      this.prefix = iOpts.prefix ? utils.regexEscape(iOpts.prefix) : iOpts.prefixEscaped || '{{';
      this.suffix = iOpts.suffix ? utils.regexEscape(iOpts.suffix) : iOpts.suffixEscaped || '}}';
      this.formatSeparator = iOpts.formatSeparator ? utils.regexEscape(iOpts.formatSeparator) : iOpts.formatSeparator || ',';

      this.unescapePrefix = iOpts.unescapeSuffix ? '' : iOpts.unescapePrefix || '-';
      this.unescapeSuffix = this.unescapePrefix ? '' : iOpts.unescapeSuffix || '';

      this.nestingPrefix = iOpts.nestingPrefix ? utils.regexEscape(iOpts.nestingPrefix) : iOpts.nestingPrefixEscaped || utils.regexEscape('$t(');
      this.nestingSuffix = iOpts.nestingSuffix ? utils.regexEscape(iOpts.nestingSuffix) : iOpts.nestingSuffixEscaped || utils.regexEscape(')');

      // the regexp
      this.resetRegExp();
    };

    Interpolator.prototype.reset = function reset() {
      if (this.options) this.init(this.options);
    };

    Interpolator.prototype.resetRegExp = function resetRegExp() {
      // the regexp
      var regexpStr = this.prefix + '(.+?)' + this.suffix;
      this.regexp = new RegExp(regexpStr, 'g');

      var regexpUnescapeStr = this.prefix + this.unescapePrefix + '(.+?)' + this.unescapeSuffix + this.suffix;
      this.regexpUnescape = new RegExp(regexpUnescapeStr, 'g');

      var nestingRegexpStr = this.nestingPrefix + '(.+?)' + this.nestingSuffix;
      this.nestingRegexp = new RegExp(nestingRegexpStr, 'g');
    };

    Interpolator.prototype.interpolate = function interpolate(str, data, lng) {
      var _this = this;

      var match = void 0,
          value = void 0;

      function regexSafe(val) {
        return val.replace(/\$/g, '$$$$');
      }

      var handleFormat = function handleFormat(key) {
        if (key.indexOf(_this.formatSeparator) < 0) return utils.getPath(data, key);

        var p = key.split(_this.formatSeparator);
        var k = p.shift().trim();
        var f = p.join(_this.formatSeparator).trim();

        return _this.format(utils.getPath(data, k), f, lng);
      };

      this.resetRegExp();

      // unescape if has unescapePrefix/Suffix
      while (match = this.regexpUnescape.exec(str)) {
        var _value = handleFormat(match[1].trim());
        str = str.replace(match[0], _value);
        this.regexpUnescape.lastIndex = 0;
      }

      // regular escape on demand
      while (match = this.regexp.exec(str)) {
        value = handleFormat(match[1].trim());
        if (typeof value !== 'string') value = utils.makeString(value);
        if (!value) {
          this.logger.warn('missed to pass in variable ' + match[1] + ' for interpolating ' + str);
          value = '';
        }
        value = this.escapeValue ? regexSafe(this.escape(value)) : regexSafe(value);
        str = str.replace(match[0], value);
        this.regexp.lastIndex = 0;
      }
      return str;
    };

    Interpolator.prototype.nest = function nest(str, fc) {
      var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};

      var match = void 0,
          value = void 0;

      var clonedOptions = JSON.parse(JSON.stringify(options));
      clonedOptions.applyPostProcessor = false; // avoid post processing on nested lookup

      function regexSafe(val) {
        return val.replace(/\$/g, '$$$$');
      }

      // if value is something like "myKey": "lorem $(anotherKey, { "count": {{aValueInOptions}} })"
      function handleHasOptions(key) {
        if (key.indexOf(',') < 0) return key;

        var p = key.split(',');
        key = p.shift();
        var optionsString = p.join(',');
        optionsString = this.interpolate(optionsString, clonedOptions);
        optionsString = optionsString.replace(/'/g, '"');

        try {
          clonedOptions = JSON.parse(optionsString);
        } catch (e) {
          this.logger.error('failed parsing options string in nesting for key ' + key, e);
        }

        return key;
      }

      // regular escape on demand
      while (match = this.nestingRegexp.exec(str)) {
        value = fc(handleHasOptions.call(this, match[1].trim()), clonedOptions);
        if (typeof value !== 'string') value = utils.makeString(value);
        if (!value) {
          this.logger.warn('missed to pass in variable ' + match[1] + ' for interpolating ' + str);
          value = '';
        }
        value = this.escapeValue ? regexSafe(utils.escape(value)) : regexSafe(value);
        str = str.replace(match[0], value);
        this.regexp.lastIndex = 0;
      }
      return str;
    };

    return Interpolator;
  }();

  exports.default = Interpolator;
});
$__System.registerDynamic("11", ["9", "b", "8"], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  var _extends = Object.assign || function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }return target;
  };

  var _slicedToArray = function () {
    function sliceIterator(arr, i) {
      var _arr = [];var _n = true;var _d = false;var _e = undefined;try {
        for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) {
          _arr.push(_s.value);if (i && _arr.length === i) break;
        }
      } catch (err) {
        _d = true;_e = err;
      } finally {
        try {
          if (!_n && _i["return"]) _i["return"]();
        } finally {
          if (_d) throw _e;
        }
      }return _arr;
    }return function (arr, i) {
      if (Array.isArray(arr)) {
        return arr;
      } else if (Symbol.iterator in Object(arr)) {
        return sliceIterator(arr, i);
      } else {
        throw new TypeError("Invalid attempt to destructure non-iterable instance");
      }
    };
  }();

  var _utils = $__require("9");

  var utils = _interopRequireWildcard(_utils);

  var _logger = $__require("b");

  var _logger2 = _interopRequireDefault(_logger);

  var _EventEmitter2 = $__require("8");

  var _EventEmitter3 = _interopRequireDefault(_EventEmitter2);

  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }

  function _interopRequireWildcard(obj) {
    if (obj && obj.__esModule) {
      return obj;
    } else {
      var newObj = {};if (obj != null) {
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) newObj[key] = obj[key];
        }
      }newObj.default = obj;return newObj;
    }
  }

  function _defaults(obj, defaults) {
    var keys = Object.getOwnPropertyNames(defaults);for (var i = 0; i < keys.length; i++) {
      var key = keys[i];var value = Object.getOwnPropertyDescriptor(defaults, key);if (value && value.configurable && obj[key] === undefined) {
        Object.defineProperty(obj, key, value);
      }
    }return obj;
  }

  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  function _possibleConstructorReturn(self, call) {
    if (!self) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }return call && (typeof call === "object" || typeof call === "function") ? call : self;
  }

  function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
    }subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : _defaults(subClass, superClass);
  }

  function remove(arr, what) {
    var found = arr.indexOf(what);

    while (found !== -1) {
      arr.splice(found, 1);
      found = arr.indexOf(what);
    }
  }

  var Connector = function (_EventEmitter) {
    _inherits(Connector, _EventEmitter);

    function Connector(backend, store, services) {
      var options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};

      _classCallCheck(this, Connector);

      var _this = _possibleConstructorReturn(this, _EventEmitter.call(this));

      _this.backend = backend;
      _this.store = store;
      _this.services = services;
      _this.options = options;
      _this.logger = _logger2.default.create('backendConnector');

      _this.state = {};
      _this.queue = [];

      _this.backend && _this.backend.init && _this.backend.init(services, options.backend, options);
      return _this;
    }

    Connector.prototype.queueLoad = function queueLoad(languages, namespaces, callback) {
      var _this2 = this;

      // find what needs to be loaded
      var toLoad = [],
          pending = [],
          toLoadLanguages = [],
          toLoadNamespaces = [];

      languages.forEach(function (lng) {
        var hasAllNamespaces = true;

        namespaces.forEach(function (ns) {
          var name = lng + '|' + ns;

          if (_this2.store.hasResourceBundle(lng, ns)) {
            _this2.state[name] = 2; // loaded
          } else if (_this2.state[name] < 0) {
            // nothing to do for err
          } else if (_this2.state[name] === 1) {
            if (pending.indexOf(name) < 0) pending.push(name);
          } else {
            _this2.state[name] = 1; // pending

            hasAllNamespaces = false;

            if (pending.indexOf(name) < 0) pending.push(name);
            if (toLoad.indexOf(name) < 0) toLoad.push(name);
            if (toLoadNamespaces.indexOf(ns) < 0) toLoadNamespaces.push(ns);
          }
        });

        if (!hasAllNamespaces) toLoadLanguages.push(lng);
      });

      if (toLoad.length || pending.length) {
        this.queue.push({
          pending: pending,
          loaded: {},
          errors: [],
          callback: callback
        });
      }

      return {
        toLoad: toLoad,
        pending: pending,
        toLoadLanguages: toLoadLanguages,
        toLoadNamespaces: toLoadNamespaces
      };
    };

    Connector.prototype.loaded = function loaded(name, err, data) {
      var _this3 = this;

      var _name$split = name.split('|'),
          _name$split2 = _slicedToArray(_name$split, 2),
          lng = _name$split2[0],
          ns = _name$split2[1];

      if (err) this.emit('failedLoading', lng, ns, err);

      if (data) {
        this.store.addResourceBundle(lng, ns, data);
      }

      // set loaded
      this.state[name] = err ? -1 : 2;
      // callback if ready
      this.queue.forEach(function (q) {
        utils.pushPath(q.loaded, [lng], ns);
        remove(q.pending, name);

        if (err) q.errors.push(err);

        if (q.pending.length === 0 && !q.done) {
          _this3.emit('loaded', q.loaded);
          q.errors.length ? q.callback(q.errors) : q.callback();
          q.done = true;
        }
      });

      // remove done load requests
      this.queue = this.queue.filter(function (q) {
        return !q.done;
      });
    };

    Connector.prototype.read = function read(lng, ns, fcName, tried, wait, callback) {
      var _this4 = this;

      if (!tried) tried = 0;
      if (!wait) wait = 250;

      if (!lng.length) return callback(null, {}); // noting to load

      this.backend[fcName](lng, ns, function (err, data) {
        if (err && data /* = retryFlag */ && tried < 5) {
          setTimeout(function () {
            _this4.read.call(_this4, lng, ns, fcName, ++tried, wait * 2, callback);
          }, wait);
          return;
        }
        callback(err, data);
      });
    };

    Connector.prototype.load = function load(languages, namespaces, callback) {
      var _this5 = this;

      if (!this.backend) {
        this.logger.warn('No backend was added via i18next.use. Will not load resources.');
        return callback && callback();
      }
      var options = _extends({}, this.backend.options, this.options.backend);

      if (typeof languages === 'string') languages = this.services.languageUtils.toResolveHierarchy(languages);
      if (typeof namespaces === 'string') namespaces = [namespaces];

      var toLoad = this.queueLoad(languages, namespaces, callback);
      if (!toLoad.toLoad.length) {
        if (!toLoad.pending.length) callback(); // nothing to load and no pendings...callback now
        return; // pendings will trigger callback
      }

      // load with multi-load
      if (options.allowMultiLoading && this.backend.readMulti) {
        this.read(toLoad.toLoadLanguages, toLoad.toLoadNamespaces, 'readMulti', null, null, function (err, data) {
          if (err) _this5.logger.warn('loading namespaces ' + toLoad.toLoadNamespaces.join(', ') + ' for languages ' + toLoad.toLoadLanguages.join(', ') + ' via multiloading failed', err);
          if (!err && data) _this5.logger.log('loaded namespaces ' + toLoad.toLoadNamespaces.join(', ') + ' for languages ' + toLoad.toLoadLanguages.join(', ') + ' via multiloading', data);

          toLoad.toLoad.forEach(function (name) {
            var _name$split3 = name.split('|'),
                _name$split4 = _slicedToArray(_name$split3, 2),
                l = _name$split4[0],
                n = _name$split4[1];

            var bundle = utils.getPath(data, [l, n]);
            if (bundle) {
              _this5.loaded(name, err, bundle);
            } else {
              var _err = 'loading namespace ' + n + ' for language ' + l + ' via multiloading failed';
              _this5.loaded(name, _err);
              _this5.logger.error(_err);
            }
          });
        });
      }

      // load one by one
      else {
          (function () {
            var readOne = function readOne(name) {
              var _this6 = this;

              var _name$split5 = name.split('|'),
                  _name$split6 = _slicedToArray(_name$split5, 2),
                  lng = _name$split6[0],
                  ns = _name$split6[1];

              this.read(lng, ns, 'read', null, null, function (err, data) {
                if (err) _this6.logger.warn('loading namespace ' + ns + ' for language ' + lng + ' failed', err);
                if (!err && data) _this6.logger.log('loaded namespace ' + ns + ' for language ' + lng, data);

                _this6.loaded(name, err, data);
              });
            };

            ;

            toLoad.toLoad.forEach(function (name) {
              readOne.call(_this5, name);
            });
          })();
        }
    };

    Connector.prototype.reload = function reload(languages, namespaces) {
      var _this7 = this;

      if (!this.backend) {
        this.logger.warn('No backend was added via i18next.use. Will not load resources.');
      }
      var options = _extends({}, this.backend.options, this.options.backend);

      if (typeof languages === 'string') languages = this.services.languageUtils.toResolveHierarchy(languages);
      if (typeof namespaces === 'string') namespaces = [namespaces];

      // load with multi-load
      if (options.allowMultiLoading && this.backend.readMulti) {
        this.read(languages, namespaces, 'readMulti', null, null, function (err, data) {
          if (err) _this7.logger.warn('reloading namespaces ' + namespaces.join(', ') + ' for languages ' + languages.join(', ') + ' via multiloading failed', err);
          if (!err && data) _this7.logger.log('reloaded namespaces ' + namespaces.join(', ') + ' for languages ' + languages.join(', ') + ' via multiloading', data);

          languages.forEach(function (l) {
            namespaces.forEach(function (n) {
              var bundle = utils.getPath(data, [l, n]);
              if (bundle) {
                _this7.loaded(l + '|' + n, err, bundle);
              } else {
                var _err2 = 'reloading namespace ' + n + ' for language ' + l + ' via multiloading failed';
                _this7.loaded(l + '|' + n, _err2);
                _this7.logger.error(_err2);
              }
            });
          });
        });
      }

      // load one by one
      else {
          (function () {
            var readOne = function readOne(name) {
              var _this8 = this;

              var _name$split7 = name.split('|'),
                  _name$split8 = _slicedToArray(_name$split7, 2),
                  lng = _name$split8[0],
                  ns = _name$split8[1];

              this.read(lng, ns, 'read', null, null, function (err, data) {
                if (err) _this8.logger.warn('reloading namespace ' + ns + ' for language ' + lng + ' failed', err);
                if (!err && data) _this8.logger.log('reloaded namespace ' + ns + ' for language ' + lng, data);

                _this8.loaded(name, err, data);
              });
            };

            ;

            languages.forEach(function (l) {
              namespaces.forEach(function (n) {
                readOne.call(_this7, l + '|' + n);
              });
            });
          })();
        }
    };

    Connector.prototype.saveMissing = function saveMissing(languages, namespace, key, fallbackValue) {
      if (this.backend && this.backend.create) this.backend.create(languages, namespace, key, fallbackValue);

      // write to store to avoid resending
      if (!languages || !languages[0]) return;
      this.store.addResource(languages[0], namespace, key, fallbackValue);
    };

    return Connector;
  }(_EventEmitter3.default);

  exports.default = Connector;
});
$__System.registerDynamic('9', [], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.makeString = makeString;
  exports.copy = copy;
  exports.setPath = setPath;
  exports.pushPath = pushPath;
  exports.getPath = getPath;
  exports.deepExtend = deepExtend;
  exports.regexEscape = regexEscape;
  exports.escape = escape;
  function makeString(object) {
    if (object == null) return '';
    return '' + object;
  }

  function copy(a, s, t) {
    a.forEach(function (m) {
      if (s[m]) t[m] = s[m];
    });
  }

  function getLastOfPath(object, path, Empty) {
    function cleanKey(key) {
      return key && key.indexOf('###') > -1 ? key.replace(/###/g, '.') : key;
    }

    var stack = typeof path !== 'string' ? [].concat(path) : path.split('.');
    while (stack.length > 1) {
      if (!object) return {};

      var key = cleanKey(stack.shift());
      if (!object[key] && Empty) object[key] = new Empty();
      object = object[key];
    }

    if (!object) return {};
    return {
      obj: object,
      k: cleanKey(stack.shift())
    };
  }

  function setPath(object, path, newValue) {
    var _getLastOfPath = getLastOfPath(object, path, Object),
        obj = _getLastOfPath.obj,
        k = _getLastOfPath.k;

    obj[k] = newValue;
  }

  function pushPath(object, path, newValue, concat) {
    var _getLastOfPath2 = getLastOfPath(object, path, Object),
        obj = _getLastOfPath2.obj,
        k = _getLastOfPath2.k;

    obj[k] = obj[k] || [];
    if (concat) obj[k] = obj[k].concat(newValue);
    if (!concat) obj[k].push(newValue);
  }

  function getPath(object, path) {
    var _getLastOfPath3 = getLastOfPath(object, path),
        obj = _getLastOfPath3.obj,
        k = _getLastOfPath3.k;

    if (!obj) return undefined;
    return obj[k];
  }

  function deepExtend(target, source, overwrite) {
    for (var prop in source) {
      if (prop in target) {
        // If we reached a leaf string in target or source then replace with source or skip depending on the 'overwrite' switch
        if (typeof target[prop] === 'string' || target[prop] instanceof String || typeof source[prop] === 'string' || source[prop] instanceof String) {
          if (overwrite) target[prop] = source[prop];
        } else {
          deepExtend(target[prop], source[prop], overwrite);
        }
      } else {
        target[prop] = source[prop];
      }
    }return target;
  }

  function regexEscape(str) {
    return str.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, '\\$&');
  }

  /* eslint-disable */
  var _entityMap = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': '&quot;',
    "'": '&#39;',
    "/": '&#x2F;'
  };
  /* eslint-enable */

  function escape(data) {
    if (typeof data === 'string') {
      return data.replace(/[&<>"'\/]/g, function (s) {
        return _entityMap[s];
      });
    } else {
      return data;
    }
  }
});
$__System.registerDynamic("8", [], true, function ($__require, exports, module) {
	'use strict';

	var global = this || self,
	    GLOBAL = global;
	Object.defineProperty(exports, "__esModule", {
		value: true
	});

	function _classCallCheck(instance, Constructor) {
		if (!(instance instanceof Constructor)) {
			throw new TypeError("Cannot call a class as a function");
		}
	}

	var EventEmitter = function () {
		function EventEmitter() {
			_classCallCheck(this, EventEmitter);

			this.observers = {};
		}

		EventEmitter.prototype.on = function on(events, listener) {
			var _this = this;

			events.split(' ').forEach(function (event) {
				_this.observers[event] = _this.observers[event] || [];
				_this.observers[event].push(listener);
			});
		};

		EventEmitter.prototype.off = function off(event, listener) {
			var _this2 = this;

			if (!this.observers[event]) {
				return;
			}

			this.observers[event].forEach(function () {
				if (!listener) {
					delete _this2.observers[event];
				} else {
					var index = _this2.observers[event].indexOf(listener);
					if (index > -1) {
						_this2.observers[event].splice(index, 1);
					}
				}
			});
		};

		EventEmitter.prototype.emit = function emit(event) {
			for (var _len = arguments.length, args = Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
				args[_key - 1] = arguments[_key];
			}

			if (this.observers[event]) {
				this.observers[event].forEach(function (observer) {
					observer.apply(undefined, args);
				});
			}

			if (this.observers['*']) {
				this.observers['*'].forEach(function (observer) {
					var _ref;

					observer.apply(observer, (_ref = [event]).concat.apply(_ref, args));
				});
			}
		};

		return EventEmitter;
	}();

	exports.default = EventEmitter;
});
$__System.registerDynamic('12', ['9', 'b', '8'], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  var _extends = Object.assign || function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }return target;
  };

  var _utils = $__require('9');

  var utils = _interopRequireWildcard(_utils);

  var _logger = $__require('b');

  var _logger2 = _interopRequireDefault(_logger);

  var _EventEmitter2 = $__require('8');

  var _EventEmitter3 = _interopRequireDefault(_EventEmitter2);

  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }

  function _interopRequireWildcard(obj) {
    if (obj && obj.__esModule) {
      return obj;
    } else {
      var newObj = {};if (obj != null) {
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) newObj[key] = obj[key];
        }
      }newObj.default = obj;return newObj;
    }
  }

  function _defaults(obj, defaults) {
    var keys = Object.getOwnPropertyNames(defaults);for (var i = 0; i < keys.length; i++) {
      var key = keys[i];var value = Object.getOwnPropertyDescriptor(defaults, key);if (value && value.configurable && obj[key] === undefined) {
        Object.defineProperty(obj, key, value);
      }
    }return obj;
  }

  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  function _possibleConstructorReturn(self, call) {
    if (!self) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }return call && (typeof call === "object" || typeof call === "function") ? call : self;
  }

  function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
    }subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : _defaults(subClass, superClass);
  }

  var Connector = function (_EventEmitter) {
    _inherits(Connector, _EventEmitter);

    function Connector(cache, store, services) {
      var options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};

      _classCallCheck(this, Connector);

      var _this = _possibleConstructorReturn(this, _EventEmitter.call(this));

      _this.cache = cache;
      _this.store = store;
      _this.services = services;
      _this.options = options;
      _this.logger = _logger2.default.create('cacheConnector');

      _this.cache && _this.cache.init && _this.cache.init(services, options.cache, options);
      return _this;
    }

    Connector.prototype.load = function load(languages, namespaces, callback) {
      var _this2 = this;

      if (!this.cache) return callback && callback();
      var options = _extends({}, this.cache.options, this.options.cache);

      if (typeof languages === 'string') languages = this.services.languageUtils.toResolveHierarchy(languages);
      if (typeof namespaces === 'string') namespaces = [namespaces];

      if (options.enabled) {
        this.cache.load(languages, function (err, data) {
          if (err) _this2.logger.error('loading languages ' + languages.join(', ') + ' from cache failed', err);
          if (data) {
            for (var l in data) {
              for (var n in data[l]) {
                if (n === 'i18nStamp') continue;
                var bundle = data[l][n];
                if (bundle) _this2.store.addResourceBundle(l, n, bundle);
              }
            }
          }
          if (callback) callback();
        });
      } else {
        if (callback) callback();
      }
    };

    Connector.prototype.save = function save() {
      if (this.cache && this.options.cache && this.options.cache.enabled) this.cache.save(this.store.data);
    };

    return Connector;
  }(_EventEmitter3.default);

  exports.default = Connector;
});
$__System.registerDynamic('13', [], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.get = get;
  exports.transformOptions = transformOptions;
  function get() {
    return {
      debug: false,
      initImmediate: true,

      ns: ['translation'],
      defaultNS: ['translation'],
      fallbackLng: ['dev'],
      fallbackNS: false, // string or array of namespaces

      whitelist: false, // array with whitelisted languages
      nonExplicitWhitelist: false,
      load: 'all', // | currentOnly | languageOnly
      preload: false, // array with preload languages

      keySeparator: '.',
      nsSeparator: ':',
      pluralSeparator: '_',
      contextSeparator: '_',

      saveMissing: false, // enable to send missing values
      saveMissingTo: 'fallback', // 'current' || 'all'
      missingKeyHandler: false, // function(lng, ns, key, fallbackValue) -> override if prefer on handling

      postProcess: false, // string or array of postProcessor names
      returnNull: true, // allows null value as valid translation
      returnEmptyString: true, // allows empty string value as valid translation
      returnObjects: false,
      joinArrays: false, // or string to join array
      returnedObjectHandler: function returnedObjectHandler() {}, // function(key, value, options) triggered if key returns object but returnObjects is set to false
      parseMissingKeyHandler: false, // function(key) parsed a key that was not found in t() before returning
      appendNamespaceToMissingKey: false,
      overloadTranslationOptionHandler: function overloadTranslationOptionHandler(args) {
        return { defaultValue: args[1] };
      },

      interpolation: {
        escapeValue: true,
        format: function format(value, _format, lng) {
          return value;
        },
        prefix: '{{',
        suffix: '}}',
        formatSeparator: ',',
        // prefixEscaped: '{{',
        // suffixEscaped: '}}',
        // unescapeSuffix: '',
        unescapePrefix: '-',

        nestingPrefix: '$t(',
        nestingSuffix: ')',
        // nestingPrefixEscaped: '$t(',
        // nestingSuffixEscaped: ')',
        defaultVariables: undefined // object that can have values to interpolate on - extends passed in interpolation data
      }
    };
  }

  function transformOptions(options) {
    // create namespace object if namespace is passed in as string
    if (typeof options.ns === 'string') options.ns = [options.ns];
    if (typeof options.fallbackLng === 'string') options.fallbackLng = [options.fallbackLng];
    if (typeof options.fallbackNS === 'string') options.fallbackNS = [options.fallbackNS];

    // extend whitelist with cimode
    if (options.whitelist && options.whitelist.indexOf('cimode') < 0) options.whitelist.push('cimode');

    return options;
  }
});
$__System.registerDynamic("c", [], true, function ($__require, exports, module) {
  "use strict";

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = {

    processors: {},

    addPostProcessor: function addPostProcessor(module) {
      this.processors[module.name] = module;
    },
    handle: function handle(processors, value, key, options, translator) {
      var _this = this;

      processors.forEach(function (processor) {
        if (_this.processors[processor]) value = _this.processors[processor].process(value, key, options, translator);
      });

      return value;
    }
  };
});
$__System.registerDynamic("b", [], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  var _extends = Object.assign || function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }return target;
  };

  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  var consoleLogger = {
    type: 'logger',

    log: function log(args) {
      this._output('log', args);
    },
    warn: function warn(args) {
      this._output('warn', args);
    },
    error: function error(args) {
      this._output('error', args);
    },
    _output: function _output(type, args) {
      if (console && console[type]) console[type].apply(console, Array.prototype.slice.call(args));
    }
  };

  var Logger = function () {
    function Logger(concreteLogger) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

      _classCallCheck(this, Logger);

      this.init(concreteLogger, options);
    }

    Logger.prototype.init = function init(concreteLogger) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

      this.prefix = options.prefix || 'i18next:';
      this.logger = concreteLogger || consoleLogger;
      this.options = options;
      this.debug = options.debug === false ? false : true;
    };

    Logger.prototype.setDebug = function setDebug(bool) {
      this.debug = bool;
    };

    Logger.prototype.log = function log() {
      this.forward(arguments, 'log', '', true);
    };

    Logger.prototype.warn = function warn() {
      this.forward(arguments, 'warn', '', true);
    };

    Logger.prototype.error = function error() {
      this.forward(arguments, 'error', '');
    };

    Logger.prototype.deprecate = function deprecate() {
      this.forward(arguments, 'warn', 'WARNING DEPRECATED: ', true);
    };

    Logger.prototype.forward = function forward(args, lvl, prefix, debugOnly) {
      if (debugOnly && !this.debug) return;
      if (typeof args[0] === 'string') args[0] = prefix + this.prefix + ' ' + args[0];
      this.logger[lvl](args);
    };

    Logger.prototype.create = function create(moduleName) {
      var sub = new Logger(this.logger, _extends({ prefix: this.prefix + ':' + moduleName + ':' }, this.options));

      return sub;
    };

    // createInstance(options = {}) {
    //   return new Logger(options, callback);
    // }

    return Logger;
  }();

  ;

  exports.default = new Logger();
});
$__System.registerDynamic('d', ['b'], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.convertAPIOptions = convertAPIOptions;
  exports.convertJSONOptions = convertJSONOptions;
  exports.convertTOptions = convertTOptions;
  exports.appendBackwardsAPI = appendBackwardsAPI;

  var _logger = $__require('b');

  var _logger2 = _interopRequireDefault(_logger);

  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }

  function convertInterpolation(options) {

    options.interpolation = {
      unescapeSuffix: 'HTML'
    };

    options.interpolation.prefix = options.interpolationPrefix || '__';
    options.interpolation.suffix = options.interpolationSuffix || '__';
    options.interpolation.escapeValue = options.escapeInterpolation || false;

    options.interpolation.nestingPrefix = options.reusePrefix || '$t(';
    options.interpolation.nestingSuffix = options.reuseSuffix || ')';

    return options;
  }

  function convertAPIOptions(options) {
    if (options.resStore) options.resources = options.resStore;

    if (options.ns && options.ns.defaultNs) {
      options.defaultNS = options.ns.defaultNs;
      options.ns = options.ns.namespaces;
    } else {
      options.defaultNS = options.ns || 'translation';
    }

    if (options.fallbackToDefaultNS && options.defaultNS) options.fallbackNS = options.defaultNS;

    options.saveMissing = options.sendMissing;
    options.saveMissingTo = options.sendMissingTo || 'current';
    options.returnNull = options.fallbackOnNull ? false : true;
    options.returnEmptyString = options.fallbackOnEmpty ? false : true;
    options.returnObjects = options.returnObjectTrees;
    options.joinArrays = '\n';

    options.returnedObjectHandler = options.objectTreeKeyHandler;
    options.parseMissingKeyHandler = options.parseMissingKey;
    options.appendNamespaceToMissingKey = true;

    options.nsSeparator = options.nsseparator;
    options.keySeparator = options.keyseparator;

    if (options.shortcutFunction === 'sprintf') {
      options.overloadTranslationOptionHandler = function (args) {
        var values = [];

        for (var i = 1; i < args.length; i++) {
          values.push(args[i]);
        }

        return {
          postProcess: 'sprintf',
          sprintf: values
        };
      };
    }

    options.whitelist = options.lngWhitelist;
    options.preload = options.preload;
    if (options.load === 'current') options.load = 'currentOnly';
    if (options.load === 'unspecific') options.load = 'languageOnly';

    // backend
    options.backend = options.backend || {};
    options.backend.loadPath = options.resGetPath || 'locales/__lng__/__ns__.json';
    options.backend.addPath = options.resPostPath || 'locales/add/__lng__/__ns__';
    options.backend.allowMultiLoading = options.dynamicLoad;

    // cache
    options.cache = options.cache || {};
    options.cache.prefix = 'res_';
    options.cache.expirationTime = 7 * 24 * 60 * 60 * 1000;
    options.cache.enabled = options.useLocalStorage ? true : false;

    options = convertInterpolation(options);
    if (options.defaultVariables) options.interpolation.defaultVariables = options.defaultVariables;

    // TODO: deprecation
    // if (options.getAsync === false) throw deprecation error

    return options;
  }

  function convertJSONOptions(options) {
    options = convertInterpolation(options);
    options.joinArrays = '\n';

    return options;
  }

  function convertTOptions(options) {
    if (options.interpolationPrefix || options.interpolationSuffix || options.escapeInterpolation) {
      options = convertInterpolation(options);
    }

    options.nsSeparator = options.nsseparator;
    options.keySeparator = options.keyseparator;

    options.returnObjects = options.returnObjectTrees;

    return options;
  }

  function appendBackwardsAPI(i18n) {
    i18n.lng = function () {
      _logger2.default.deprecate('i18next.lng() can be replaced by i18next.language for detected language or i18next.languages for languages ordered by translation lookup.');
      return i18n.services.languageUtils.toResolveHierarchy(i18n.language)[0];
    };

    i18n.preload = function (lngs, cb) {
      _logger2.default.deprecate('i18next.preload() can be replaced with i18next.loadLanguages()');
      i18n.loadLanguages(lngs, cb);
    };

    i18n.setLng = function (lng, options, callback) {
      _logger2.default.deprecate('i18next.setLng() can be replaced with i18next.changeLanguage() or i18next.getFixedT() to get a translation function with fixed language or namespace.');
      if (typeof options === 'function') {
        callback = options;
        options = {};
      }
      if (!options) options = {};

      if (options.fixLng === true) {
        if (callback) return callback(null, i18n.getFixedT(lng));
      }

      i18n.changeLanguage(lng, callback);
    };

    i18n.addPostProcessor = function (name, fc) {
      _logger2.default.deprecate('i18next.addPostProcessor() can be replaced by i18next.use({ type: \'postProcessor\', name: \'name\', process: fc })');
      i18n.use({
        type: 'postProcessor',
        name: name,
        process: fc
      });
    };
  }
});
$__System.registerDynamic("14", ["b", "8", "7", "a", "e", "f", "10", "11", "12", "13", "c", "d"], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  var _typeof = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function (obj) {
    return typeof obj;
  } : function (obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };

  var _extends = Object.assign || function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }return target;
  };

  var _logger = $__require("b");

  var _logger2 = _interopRequireDefault(_logger);

  var _EventEmitter2 = $__require("8");

  var _EventEmitter3 = _interopRequireDefault(_EventEmitter2);

  var _ResourceStore = $__require("7");

  var _ResourceStore2 = _interopRequireDefault(_ResourceStore);

  var _Translator = $__require("a");

  var _Translator2 = _interopRequireDefault(_Translator);

  var _LanguageUtils = $__require("e");

  var _LanguageUtils2 = _interopRequireDefault(_LanguageUtils);

  var _PluralResolver = $__require("f");

  var _PluralResolver2 = _interopRequireDefault(_PluralResolver);

  var _Interpolator = $__require("10");

  var _Interpolator2 = _interopRequireDefault(_Interpolator);

  var _BackendConnector = $__require("11");

  var _BackendConnector2 = _interopRequireDefault(_BackendConnector);

  var _CacheConnector = $__require("12");

  var _CacheConnector2 = _interopRequireDefault(_CacheConnector);

  var _defaults2 = $__require("13");

  var _postProcessor = $__require("c");

  var _postProcessor2 = _interopRequireDefault(_postProcessor);

  var _v = $__require("d");

  var compat = _interopRequireWildcard(_v);

  function _interopRequireWildcard(obj) {
    if (obj && obj.__esModule) {
      return obj;
    } else {
      var newObj = {};if (obj != null) {
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) newObj[key] = obj[key];
        }
      }newObj.default = obj;return newObj;
    }
  }

  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }

  function _defaults(obj, defaults) {
    var keys = Object.getOwnPropertyNames(defaults);for (var i = 0; i < keys.length; i++) {
      var key = keys[i];var value = Object.getOwnPropertyDescriptor(defaults, key);if (value && value.configurable && obj[key] === undefined) {
        Object.defineProperty(obj, key, value);
      }
    }return obj;
  }

  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  function _possibleConstructorReturn(self, call) {
    if (!self) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }return call && (typeof call === "object" || typeof call === "function") ? call : self;
  }

  function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
    }subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : _defaults(subClass, superClass);
  }

  function noop() {};

  var I18n = function (_EventEmitter) {
    _inherits(I18n, _EventEmitter);

    function I18n() {
      var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var callback = arguments[1];

      _classCallCheck(this, I18n);

      var _this = _possibleConstructorReturn(this, _EventEmitter.call(this));

      _this.options = (0, _defaults2.transformOptions)(options);
      _this.services = {};
      _this.logger = _logger2.default;
      _this.modules = {};

      if (callback && !_this.isInitialized) _this.init(options, callback);
      return _this;
    }

    I18n.prototype.init = function init(options, callback) {
      var _this2 = this;

      if (typeof options === 'function') {
        callback = options;
        options = {};
      }
      if (!options) options = {};

      if (options.compatibilityAPI === 'v1') {
        this.options = _extends({}, (0, _defaults2.get)(), (0, _defaults2.transformOptions)(compat.convertAPIOptions(options)), {});
      } else if (options.compatibilityJSON === 'v1') {
        this.options = _extends({}, (0, _defaults2.get)(), (0, _defaults2.transformOptions)(compat.convertJSONOptions(options)), {});
      } else {
        this.options = _extends({}, (0, _defaults2.get)(), this.options, (0, _defaults2.transformOptions)(options));
      }
      if (!callback) callback = noop;

      function createClassOnDemand(ClassOrObject) {
        if (!ClassOrObject) return;
        if (typeof ClassOrObject === 'function') return new ClassOrObject();
        return ClassOrObject;
      }

      // init services
      if (!this.options.isClone) {
        if (this.modules.logger) {
          _logger2.default.init(createClassOnDemand(this.modules.logger), this.options);
        } else {
          _logger2.default.init(null, this.options);
        }

        var lu = new _LanguageUtils2.default(this.options);
        this.store = new _ResourceStore2.default(this.options.resources, this.options);

        var s = this.services;
        s.logger = _logger2.default;
        s.resourceStore = this.store;
        s.resourceStore.on('added removed', function (lng, ns) {
          s.cacheConnector.save();
        });
        s.languageUtils = lu;
        s.pluralResolver = new _PluralResolver2.default(lu, { prepend: this.options.pluralSeparator, compatibilityJSON: this.options.compatibilityJSON });
        s.interpolator = new _Interpolator2.default(this.options);

        s.backendConnector = new _BackendConnector2.default(createClassOnDemand(this.modules.backend), s.resourceStore, s, this.options);
        // pipe events from backendConnector
        s.backendConnector.on('*', function (event) {
          for (var _len = arguments.length, args = Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
            args[_key - 1] = arguments[_key];
          }

          _this2.emit.apply(_this2, [event].concat(args));
        });

        s.backendConnector.on('loaded', function (loaded) {
          s.cacheConnector.save();
        });

        s.cacheConnector = new _CacheConnector2.default(createClassOnDemand(this.modules.cache), s.resourceStore, s, this.options);
        // pipe events from backendConnector
        s.cacheConnector.on('*', function (event) {
          for (var _len2 = arguments.length, args = Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
            args[_key2 - 1] = arguments[_key2];
          }

          _this2.emit.apply(_this2, [event].concat(args));
        });

        if (this.modules.languageDetector) {
          s.languageDetector = createClassOnDemand(this.modules.languageDetector);
          s.languageDetector.init(s, this.options.detection, this.options);
        }

        this.translator = new _Translator2.default(this.services, this.options);
        // pipe events from translator
        this.translator.on('*', function (event) {
          for (var _len3 = arguments.length, args = Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
            args[_key3 - 1] = arguments[_key3];
          }

          _this2.emit.apply(_this2, [event].concat(args));
        });
      }

      // append api
      var storeApi = ['getResource', 'addResource', 'addResources', 'addResourceBundle', 'removeResourceBundle', 'hasResourceBundle', 'getResourceBundle'];
      storeApi.forEach(function (fcName) {
        _this2[fcName] = function () {
          return this.store[fcName].apply(this.store, arguments);
        };
      });

      // TODO: COMPATIBILITY remove this
      if (this.options.compatibilityAPI === 'v1') compat.appendBackwardsAPI(this);

      var load = function load() {
        _this2.changeLanguage(_this2.options.lng, function (err, t) {
          _this2.isInitialized = true;
          _this2.emit('initialized', _this2.options);
          _this2.logger.log('initialized', _this2.options);

          callback(err, t);
        });
      };

      if (this.options.resources || !this.options.initImmediate) {
        load();
      } else {
        setTimeout(load, 0);
      }

      return this;
    };

    I18n.prototype.loadResources = function loadResources(callback) {
      var _this3 = this;

      if (!callback) callback = noop;

      if (!this.options.resources) {
        var _ret = function () {
          if (_this3.language && _this3.language.toLowerCase() === 'cimode') return {
            v: callback()
          }; // avoid loading resources for cimode

          var toLoad = [];

          var append = function append(lng) {
            var lngs = _this3.services.languageUtils.toResolveHierarchy(lng);
            lngs.forEach(function (l) {
              if (toLoad.indexOf(l) < 0) toLoad.push(l);
            });
          };

          append(_this3.language);

          if (_this3.options.preload) {
            _this3.options.preload.forEach(function (l) {
              append(l);
            });
          }

          _this3.services.cacheConnector.load(toLoad, _this3.options.ns, function () {
            _this3.services.backendConnector.load(toLoad, _this3.options.ns, callback);
          });
        }();

        if ((typeof _ret === 'undefined' ? 'undefined' : _typeof(_ret)) === "object") return _ret.v;
      } else {
        callback(null);
      }
    };

    I18n.prototype.reloadResources = function reloadResources(lngs, ns) {
      if (!lngs) lngs = this.languages;
      if (!ns) ns = this.options.ns;
      this.services.backendConnector.reload(lngs, ns);
    };

    I18n.prototype.use = function use(module) {
      if (module.type === 'backend') {
        this.modules.backend = module;
      }

      if (module.type === 'cache') {
        this.modules.cache = module;
      }

      if (module.type === 'logger' || module.log && module.warn && module.warn) {
        this.modules.logger = module;
      }

      if (module.type === 'languageDetector') {
        this.modules.languageDetector = module;
      }

      if (module.type === 'postProcessor') {
        _postProcessor2.default.addPostProcessor(module);
      }

      return this;
    };

    I18n.prototype.changeLanguage = function changeLanguage(lng, callback) {
      var _this4 = this;

      var done = function done(err) {
        if (lng) {
          _this4.emit('languageChanged', lng);
          _this4.logger.log('languageChanged', lng);
        }

        if (callback) callback(err, function () {
          for (var _len4 = arguments.length, args = Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
            args[_key4] = arguments[_key4];
          }

          return _this4.t.apply(_this4, args);
        });
      };

      if (!lng && this.services.languageDetector) lng = this.services.languageDetector.detect();

      if (lng) {
        this.language = lng;
        this.languages = this.services.languageUtils.toResolveHierarchy(lng);

        this.translator.changeLanguage(lng);

        if (this.services.languageDetector) this.services.languageDetector.cacheUserLanguage(lng);
      }

      this.loadResources(function (err) {
        done(err);
      });
    };

    I18n.prototype.getFixedT = function getFixedT(lng, ns) {
      var _this5 = this;

      var fixedT = function fixedT(key) {
        var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

        var options = _extends({}, opts);
        options.lng = options.lng || fixedT.lng;
        options.ns = options.ns || fixedT.ns;
        return _this5.t(key, options);
      };
      fixedT.lng = lng;
      fixedT.ns = ns;
      return fixedT;
    };

    I18n.prototype.t = function t() {
      return this.translator && this.translator.translate.apply(this.translator, arguments);
    };

    I18n.prototype.exists = function exists() {
      return this.translator && this.translator.exists.apply(this.translator, arguments);
    };

    I18n.prototype.setDefaultNamespace = function setDefaultNamespace(ns) {
      this.options.defaultNS = ns;
    };

    I18n.prototype.loadNamespaces = function loadNamespaces(ns, callback) {
      var _this6 = this;

      if (!this.options.ns) return callback && callback();
      if (typeof ns === 'string') ns = [ns];

      ns.forEach(function (n) {
        if (_this6.options.ns.indexOf(n) < 0) _this6.options.ns.push(n);
      });

      this.loadResources(callback);
    };

    I18n.prototype.loadLanguages = function loadLanguages(lngs, callback) {
      if (typeof lngs === 'string') lngs = [lngs];
      var preloaded = this.options.preload || [];

      var newLngs = lngs.filter(function (lng) {
        return preloaded.indexOf(lng) < 0;
      });
      // Exit early if all given languages are already preloaded
      if (!newLngs.length) return callback();

      this.options.preload = preloaded.concat(newLngs);
      this.loadResources(callback);
    };

    I18n.prototype.dir = function dir(lng) {
      if (!lng) lng = this.language;
      if (!lng) return 'rtl';

      var rtlLngs = ['ar', 'shu', 'sqr', 'ssh', 'xaa', 'yhd', 'yud', 'aao', 'abh', 'abv', 'acm', 'acq', 'acw', 'acx', 'acy', 'adf', 'ads', 'aeb', 'aec', 'afb', 'ajp', 'apc', 'apd', 'arb', 'arq', 'ars', 'ary', 'arz', 'auz', 'avl', 'ayh', 'ayl', 'ayn', 'ayp', 'bbz', 'pga', 'he', 'iw', 'ps', 'pbt', 'pbu', 'pst', 'prp', 'prd', 'ur', 'ydd', 'yds', 'yih', 'ji', 'yi', 'hbo', 'men', 'xmn', 'fa', 'jpr', 'peo', 'pes', 'prs', 'dv', 'sam'];

      return rtlLngs.indexOf(this.services.languageUtils.getLanguagePartFromCode(lng)) >= 0 ? 'rtl' : 'ltr';
    };

    I18n.prototype.createInstance = function createInstance() {
      var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var callback = arguments[1];

      return new I18n(options, callback);
    };

    I18n.prototype.cloneInstance = function cloneInstance() {
      var _this7 = this;

      var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var callback = arguments[1];

      var clone = new I18n(_extends({}, options, this.options, { isClone: true }), callback);
      var membersToCopy = ['store', 'services', 'language'];
      membersToCopy.forEach(function (m) {
        clone[m] = _this7[m];
      });
      clone.translator = new _Translator2.default(clone.services, clone.options);
      clone.translator.on('*', function (event) {
        for (var _len5 = arguments.length, args = Array(_len5 > 1 ? _len5 - 1 : 0), _key5 = 1; _key5 < _len5; _key5++) {
          args[_key5 - 1] = arguments[_key5];
        }

        clone.emit.apply(clone, [event].concat(args));
      });

      return clone;
    };

    return I18n;
  }(_EventEmitter3.default);

  exports.default = new I18n();
});
$__System.registerDynamic('15', ['14'], true, function ($__require, exports, module) {
  'use strict';

  var global = this || self,
      GLOBAL = global;
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  var _i18next = $__require('14');

  var _i18next2 = _interopRequireDefault(_i18next);

  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }

  exports.default = _i18next2.default;
});
$__System.registerDynamic('16', ['15'], true, function ($__require, exports, module) {
  var global = this || self,
      GLOBAL = global;
  module.exports = $__require('15').default;
});
(function() {
var define = $__System.amdDefine;
define("17", ["require", "exports", "4", "16", "5"], function(require, exports, tslib_1, i18next, context_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var NAMESPACE = 'las';
  var avaliable = ['pt-BR', 'es'];
  var I18N = (function() {
    function I18N(lng) {
      this.lng = lng;
      this.i18n = i18next.createInstance().init({
        lng: lng,
        load: 'currentOnly',
        ns: [NAMESPACE],
        fallbackLng: ''
      });
    }
    I18N_1 = I18N;
    I18N.prototype.t = function(key, context) {
      var o = Object.assign({
        ns: NAMESPACE,
        lng: this.lng
      }, context);
      return this.i18n.t(key, o);
    };
    I18N.prototype.addResources = function(lang, resource) {
      var _this = this;
      if (typeof lang === "string") {
        this.i18n.addResources(lang, NAMESPACE, I18N_1.parseResource(resource));
      } else {
        var resources_1 = lang;
        Object.keys(resources_1).forEach(function(lng) {
          return _this.addResources(lng, resources_1[lng]);
        });
      }
      return this;
    };
    I18N.parseResource = function(resource) {
      var r = {};
      Object.keys(resource).forEach(function(key) {
        return r[key] = resource[key].replace(/\$\{([^\}]+)\}/g, function(_, content) {
          return "{{" + content + "}}";
        });
      });
      return r;
    };
    I18N.prototype.on = function(event, callback) {
      this.i18n.on(event, callback);
      return this;
    };
    I18N.avaliable = avaliable;
    I18N = I18N_1 = tslib_1.__decorate([context_1.injectable(), tslib_1.__param(0, context_1.inject(context_1.Types.Language)), tslib_1.__metadata("design:paramtypes", [String])], I18N);
    return I18N;
    var I18N_1;
  }());
  exports.I18N = I18N;
});

})();
(function() {
var define = $__System.amdDefine;
define("18", ["require", "exports", "19", "6", "1a", "5", "17"], function(require, exports, error_1, uuid_utils_1, index_1, context_1, i18n_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var LasConfigurationSyntax = (function() {
    function LasConfigurationSyntax() {}
    LasConfigurationSyntax.prototype.withAutoStartServices = function(autoStartSerivices) {
      this.autoStartServices = autoStartSerivices;
      return this;
    };
    LasConfigurationSyntax.prototype.withServices = function() {
      var services = [];
      for (var _i = 0; _i < arguments.length; _i++) {
        services[_i] = arguments[_i];
      }
      this.services = services;
      return this;
    };
    LasConfigurationSyntax.prototype.withTemplate = function(reporter) {
      this.reporter = reporter;
      return this;
    };
    LasConfigurationSyntax.prototype.withLanguage = function(language) {
      this.language = (typeof language === 'function') ? language() : language;
      return this;
    };
    LasConfigurationSyntax.prototype.withUUIDFactory = function(factory) {
      var uuid = factory();
      if (!uuid || !uuid_utils_1.UUIDUtils.test(uuid)) {
        throw new error_1.UnsupportedOperationError('invalid uuid');
      }
      this.uuid = uuid;
      return this;
    };
    LasConfigurationSyntax.prototype.withDefaults = function() {
      var _this = this;
      this.withAutoStartServices(true).withTemplate(index_1.HiddenReporter).withLanguage(function() {
        return _this.getLanguage();
      }).withUUIDFactory(function() {
        return _this.getUUID();
      });
      return this;
    };
    LasConfigurationSyntax.prototype.getLanguage = function() {
      var def = i18n_1.I18N.avaliable[0];
      var nav = navigator;
      if (nav && nav.languages) {
        return nav.languages.find(function(item) {
          return i18n_1.I18N.avaliable.indexOf(item) !== -1;
        }) || def;
      }
      return def;
    };
    LasConfigurationSyntax.prototype.getUUID = function() {
      var storage = context_1.context.get(context_1.Types.Storage);
      var UUID_KEY = 'las-uuid';
      var uuid = storage.get(UUID_KEY);
      if (!uuid) {
        storage.set(UUID_KEY, uuid = uuid_utils_1.UUIDUtils.generate());
      }
      return uuid;
    };
    return LasConfigurationSyntax;
  }());
  exports.LasConfigurationSyntax = LasConfigurationSyntax;
});

})();
(function() {
var define = $__System.amdDefine;
define("1b", [], function() {
  "use strict";
  return {
    "name": "las-update",
    "release": "las-update-installer-2.2.6"
  };
});

})();
(function() {
var define = $__System.amdDefine;
define("1c", ["require", "exports"], function(require, exports) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var ServiceStarter = (function() {
    function ServiceStarter(metadata, orchestration) {
      this.metadata = metadata;
      this.orchestration = orchestration;
    }
    ServiceStarter.prototype.info = function() {
      return this.orchestration.info(this.metadata);
    };
    ServiceStarter.prototype.install = function() {
      var _this = this;
      if (!this._install) {
        this._install = this.info().then(function(response) {
          switch (response.status) {
            case 'STARTED':
            case 'STOPED':
              return response;
            default:
              return _this.orchestration.install(_this.metadata);
          }
        });
      }
      return this._install;
    };
    ServiceStarter.prototype.start = function() {
      var _this = this;
      return this.info().then(function(response) {
        switch (response.status) {
          case 'STARTED':
            return response;
          case 'STOPED':
            return _this.orchestration.start(_this.metadata);
          default:
            return _this.install().then(function() {
              return _this.orchestration.start(_this.metadata);
            });
        }
      });
    };
    return ServiceStarter;
  }());
  exports.ServiceStarter = ServiceStarter;
});

})();
(function() {
var define = $__System.amdDefine;
define("1d", ["require", "exports"], function(require, exports) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var Scanner = (function() {
    function Scanner(data) {
      this.batchSize = 1;
      this.data = data;
    }
    Scanner.prototype.batch = function(size) {
      this.batchSize = size;
      return this;
    };
    Scanner.prototype.find = function(test) {
      return this.findRecursive(test, 0);
    };
    Scanner.prototype.findRecursive = function(test, current) {
      var _this = this;
      var length = this.data.length;
      var end = current + this.batchSize;
      if (current > length) {
        return Promise.resolve(null);
      }
      var data = this.data.slice(current, end);
      var promises = data.map(function(item, i) {
        return Promise.resolve(test(item, current + i));
      });
      return Promise.all(promises).then(function(responses) {
        var i = responses.findIndex(function(i) {
          return i;
        });
        return i >= 0 ? data[i] : _this.findRecursive(test, end);
      });
    };
    return Scanner;
  }());
  exports.Scanner = Scanner;
});

})();
(function() {
var define = $__System.amdDefine;
define("1e", ["require", "exports"], function(require, exports) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var ArrayUtils = (function() {
    function ArrayUtils() {}
    ArrayUtils.range = function(begin, end) {
      var start = Math.min(begin, end);
      var length = Math.max(begin, end) - start + 1;
      return Array.from(Array(length)).map(function(_, i) {
        return i + start;
      });
    };
    return ArrayUtils;
  }());
  exports.ArrayUtils = ArrayUtils;
});

})();
(function() {
var define = $__System.amdDefine;
define("1f", ["require", "exports", "20"], function(require, exports, browser_utils_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var CustomProtocolUtils = (function() {
    function CustomProtocolUtils() {}
    CustomProtocolUtils.open = function(url) {
      if (navigator.msLaunchUri) {
        navigator.msLaunchUri(url);
        return;
      } else {
        browser_utils_1.BrowserUtils.createIFrame(url);
      }
    };
    return CustomProtocolUtils;
  }());
  exports.CustomProtocolUtils = CustomProtocolUtils;
});

})();
(function() {
var define = $__System.amdDefine;
define("21", ["require", "exports", "4", "1d", "1e", "19", "1f", "22", "5", "23"], function(require, exports, tslib_1, scanner_1, array_utils_1, error_1, custom_protocol_utils_1, timer_utils_1, context_1, orchestration_methods_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var HOST_KEY = 'las-host';
  var VERSION_REGEXP = /-\d+\.\d+\.\d+(\-SNAPSHOT)?$/g;
  var OrchestrationScanner = (function() {
    function OrchestrationScanner(methods, storage, uuid, _a) {
      var release = _a.release;
      this.methods = methods;
      this.storage = storage;
      this.uuid = uuid;
      this.configuration = {
        start: 32768,
        end: 32818,
        step: 8,
        scanTimes: 3,
        delay: 2000
      };
      this.scanner = new scanner_1.Scanner(array_utils_1.ArrayUtils.range(this.configuration.start, this.configuration.end)).batch(this.configuration.step);
      this.releaseRegexp = new RegExp("^" + release.replace(VERSION_REGEXP, ''), 'g');
    }
    OrchestrationScanner.prototype.stored = function() {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var stored,
            err_1;
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              stored = this.storage.get(HOST_KEY);
              if (!stored) {
                throw new error_1.NotFoundError();
              }
              _a.label = 1;
            case 1:
              _a.trys.push([1, 3, , 4]);
              return [4, this.info(stored)];
            case 2:
              return [2, _a.sent()];
            case 3:
              err_1 = _a.sent();
              this.storage.delete(HOST_KEY);
              throw err_1;
            case 4:
              return [2];
          }
        });
      });
    };
    OrchestrationScanner.prototype.getHost = function(port) {
      return "http://127.0.0.1:" + port;
    };
    OrchestrationScanner.prototype.scan = function() {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var err_2,
            info;
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              _a.trys.push([0, 2, , 3]);
              return [4, this.stored()];
            case 1:
              return [2, _a.sent()];
            case 2:
              err_2 = _a.sent();
              if (!(err_2 instanceof error_1.NotFoundError))
                throw err_2;
              return [3, 3];
            case 3:
              this.open();
              return [4, timer_utils_1.TimerUtils.wait(this.configuration.delay)];
            case 4:
              _a.sent();
              return [4, this.scanTimes(this.configuration.scanTimes)];
            case 5:
              info = _a.sent();
              this.storage.set(HOST_KEY, info._links.self.href);
              return [2, info];
          }
        });
      });
    };
    OrchestrationScanner.prototype.scanTimes = function(times, current) {
      if (current === void 0) {
        current = 0;
      }
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var err_3,
            next;
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              _a.trys.push([0, 2, , 5]);
              return [4, this.scanOnce()];
            case 1:
              return [2, _a.sent()];
            case 2:
              err_3 = _a.sent();
              next = current + 1;
              if (!(err_3 instanceof error_1.NotFoundError && next < times))
                return [3, 4];
              return [4, timer_utils_1.TimerUtils.wait(this.configuration.delay)];
            case 3:
              _a.sent();
              return [2, this.scanTimes(times, next)];
            case 4:
              throw err_3;
            case 5:
              return [2];
          }
        });
      });
    };
    OrchestrationScanner.prototype.check = function(port) {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var err_4;
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              _a.trys.push([0, 2, , 3]);
              return [4, this.info(this.getHost(port))];
            case 1:
              return [2, _a.sent()];
            case 2:
              err_4 = _a.sent();
              return [2, null];
            case 3:
              return [2];
          }
        });
      });
    };
    OrchestrationScanner.prototype.scanOnce = function() {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var _this = this;
        var cache,
            port;
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              cache = {};
              return [4, this.scanner.find(function(port) {
                return _this.check(port).then(function(response) {
                  return !!(cache[port] = response);
                });
              })];
            case 1:
              port = _a.sent();
              if (port) {
                return [2, cache[port]];
              }
              throw new error_1.NotFoundError();
          }
        });
      });
    };
    OrchestrationScanner.prototype.info = function(href) {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var info,
            err_5;
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              _a.trys.push([0, 2, , 3]);
              return [4, this.methods.info({
                token: this.uuid,
                _links: {self: {href: href}}
              })];
            case 1:
              info = _a.sent();
              return [3, 3];
            case 2:
              err_5 = _a.sent();
              throw new error_1.NotFoundError();
            case 3:
              if (!info.release.match(this.releaseRegexp)) {
                throw new error_1.UnsupportedOperationError('wrong host');
              }
              info.token = this.uuid;
              return [2, info];
          }
        });
      });
    };
    OrchestrationScanner.prototype.open = function() {
      var data = {
        id: this.uuid,
        version: "1.0.0"
      };
      var uri = this.makeCustomUri(data);
      custom_protocol_utils_1.CustomProtocolUtils.open(uri);
    };
    OrchestrationScanner.prototype.makeCustomUri = function(data) {
      return "mvupdate:connect?" + btoa(JSON.stringify(data));
    };
    OrchestrationScanner = tslib_1.__decorate([context_1.injectable(), tslib_1.__param(0, context_1.inject(context_1.Types.OrchestrationMethods)), tslib_1.__param(1, context_1.inject(context_1.Types.Storage)), tslib_1.__param(2, context_1.inject(context_1.Types.UUID)), tslib_1.__param(3, context_1.inject(context_1.Types.OrchestrationMetadata)), tslib_1.__metadata("design:paramtypes", [orchestration_methods_1.OrchestrationMethods, Object, String, Object])], OrchestrationScanner);
    return OrchestrationScanner;
  }());
  exports.OrchestrationScanner = OrchestrationScanner;
});

})();
$__System.registerDynamic('24', [], true, function ($__require, exports, module) {
  var global = this || self,
      GLOBAL = global;
  exports = module.exports = SemVer;

  // The debug function is excluded entirely from the minified version.
  /* nomin */var debug;
  /* nomin */if (typeof process === 'object' &&
  /* nomin */process.env &&
  /* nomin */process.env.NODE_DEBUG &&
  /* nomin *//\bsemver\b/i.test(process.env.NODE_DEBUG))
    /* nomin */debug = function () {
      /* nomin */var args = Array.prototype.slice.call(arguments, 0);
      /* nomin */args.unshift('SEMVER');
      /* nomin */console.log.apply(console, args);
      /* nomin */
    };
    /* nomin */else
    /* nomin */debug = function () {};

  // Note: this is the semver.org version of the spec that it implements
  // Not necessarily the package version of this code.
  exports.SEMVER_SPEC_VERSION = '2.0.0';

  var MAX_LENGTH = 256;
  var MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER || 9007199254740991;

  // Max safe segment length for coercion.
  var MAX_SAFE_COMPONENT_LENGTH = 16;

  // The actual regexps go on exports.re
  var re = exports.re = [];
  var src = exports.src = [];
  var R = 0;

  // The following Regular Expressions can be used for tokenizing,
  // validating, and parsing SemVer version strings.

  // ## Numeric Identifier
  // A single `0`, or a non-zero digit followed by zero or more digits.

  var NUMERICIDENTIFIER = R++;
  src[NUMERICIDENTIFIER] = '0|[1-9]\\d*';
  var NUMERICIDENTIFIERLOOSE = R++;
  src[NUMERICIDENTIFIERLOOSE] = '[0-9]+';

  // ## Non-numeric Identifier
  // Zero or more digits, followed by a letter or hyphen, and then zero or
  // more letters, digits, or hyphens.

  var NONNUMERICIDENTIFIER = R++;
  src[NONNUMERICIDENTIFIER] = '\\d*[a-zA-Z-][a-zA-Z0-9-]*';

  // ## Main Version
  // Three dot-separated numeric identifiers.

  var MAINVERSION = R++;
  src[MAINVERSION] = '(' + src[NUMERICIDENTIFIER] + ')\\.' + '(' + src[NUMERICIDENTIFIER] + ')\\.' + '(' + src[NUMERICIDENTIFIER] + ')';

  var MAINVERSIONLOOSE = R++;
  src[MAINVERSIONLOOSE] = '(' + src[NUMERICIDENTIFIERLOOSE] + ')\\.' + '(' + src[NUMERICIDENTIFIERLOOSE] + ')\\.' + '(' + src[NUMERICIDENTIFIERLOOSE] + ')';

  // ## Pre-release Version Identifier
  // A numeric identifier, or a non-numeric identifier.

  var PRERELEASEIDENTIFIER = R++;
  src[PRERELEASEIDENTIFIER] = '(?:' + src[NUMERICIDENTIFIER] + '|' + src[NONNUMERICIDENTIFIER] + ')';

  var PRERELEASEIDENTIFIERLOOSE = R++;
  src[PRERELEASEIDENTIFIERLOOSE] = '(?:' + src[NUMERICIDENTIFIERLOOSE] + '|' + src[NONNUMERICIDENTIFIER] + ')';

  // ## Pre-release Version
  // Hyphen, followed by one or more dot-separated pre-release version
  // identifiers.

  var PRERELEASE = R++;
  src[PRERELEASE] = '(?:-(' + src[PRERELEASEIDENTIFIER] + '(?:\\.' + src[PRERELEASEIDENTIFIER] + ')*))';

  var PRERELEASELOOSE = R++;
  src[PRERELEASELOOSE] = '(?:-?(' + src[PRERELEASEIDENTIFIERLOOSE] + '(?:\\.' + src[PRERELEASEIDENTIFIERLOOSE] + ')*))';

  // ## Build Metadata Identifier
  // Any combination of digits, letters, or hyphens.

  var BUILDIDENTIFIER = R++;
  src[BUILDIDENTIFIER] = '[0-9A-Za-z-]+';

  // ## Build Metadata
  // Plus sign, followed by one or more period-separated build metadata
  // identifiers.

  var BUILD = R++;
  src[BUILD] = '(?:\\+(' + src[BUILDIDENTIFIER] + '(?:\\.' + src[BUILDIDENTIFIER] + ')*))';

  // ## Full Version String
  // A main version, followed optionally by a pre-release version and
  // build metadata.

  // Note that the only major, minor, patch, and pre-release sections of
  // the version string are capturing groups.  The build metadata is not a
  // capturing group, because it should not ever be used in version
  // comparison.

  var FULL = R++;
  var FULLPLAIN = 'v?' + src[MAINVERSION] + src[PRERELEASE] + '?' + src[BUILD] + '?';

  src[FULL] = '^' + FULLPLAIN + '$';

  // like full, but allows v1.2.3 and =1.2.3, which people do sometimes.
  // also, 1.0.0alpha1 (prerelease without the hyphen) which is pretty
  // common in the npm registry.
  var LOOSEPLAIN = '[v=\\s]*' + src[MAINVERSIONLOOSE] + src[PRERELEASELOOSE] + '?' + src[BUILD] + '?';

  var LOOSE = R++;
  src[LOOSE] = '^' + LOOSEPLAIN + '$';

  var GTLT = R++;
  src[GTLT] = '((?:<|>)?=?)';

  // Something like "2.*" or "1.2.x".
  // Note that "x.x" is a valid xRange identifer, meaning "any version"
  // Only the first item is strictly required.
  var XRANGEIDENTIFIERLOOSE = R++;
  src[XRANGEIDENTIFIERLOOSE] = src[NUMERICIDENTIFIERLOOSE] + '|x|X|\\*';
  var XRANGEIDENTIFIER = R++;
  src[XRANGEIDENTIFIER] = src[NUMERICIDENTIFIER] + '|x|X|\\*';

  var XRANGEPLAIN = R++;
  src[XRANGEPLAIN] = '[v=\\s]*(' + src[XRANGEIDENTIFIER] + ')' + '(?:\\.(' + src[XRANGEIDENTIFIER] + ')' + '(?:\\.(' + src[XRANGEIDENTIFIER] + ')' + '(?:' + src[PRERELEASE] + ')?' + src[BUILD] + '?' + ')?)?';

  var XRANGEPLAINLOOSE = R++;
  src[XRANGEPLAINLOOSE] = '[v=\\s]*(' + src[XRANGEIDENTIFIERLOOSE] + ')' + '(?:\\.(' + src[XRANGEIDENTIFIERLOOSE] + ')' + '(?:\\.(' + src[XRANGEIDENTIFIERLOOSE] + ')' + '(?:' + src[PRERELEASELOOSE] + ')?' + src[BUILD] + '?' + ')?)?';

  var XRANGE = R++;
  src[XRANGE] = '^' + src[GTLT] + '\\s*' + src[XRANGEPLAIN] + '$';
  var XRANGELOOSE = R++;
  src[XRANGELOOSE] = '^' + src[GTLT] + '\\s*' + src[XRANGEPLAINLOOSE] + '$';

  // Coercion.
  // Extract anything that could conceivably be a part of a valid semver
  var COERCE = R++;
  src[COERCE] = '(?:^|[^\\d])' + '(\\d{1,' + MAX_SAFE_COMPONENT_LENGTH + '})' + '(?:\\.(\\d{1,' + MAX_SAFE_COMPONENT_LENGTH + '}))?' + '(?:\\.(\\d{1,' + MAX_SAFE_COMPONENT_LENGTH + '}))?' + '(?:$|[^\\d])';

  // Tilde ranges.
  // Meaning is "reasonably at or greater than"
  var LONETILDE = R++;
  src[LONETILDE] = '(?:~>?)';

  var TILDETRIM = R++;
  src[TILDETRIM] = '(\\s*)' + src[LONETILDE] + '\\s+';
  re[TILDETRIM] = new RegExp(src[TILDETRIM], 'g');
  var tildeTrimReplace = '$1~';

  var TILDE = R++;
  src[TILDE] = '^' + src[LONETILDE] + src[XRANGEPLAIN] + '$';
  var TILDELOOSE = R++;
  src[TILDELOOSE] = '^' + src[LONETILDE] + src[XRANGEPLAINLOOSE] + '$';

  // Caret ranges.
  // Meaning is "at least and backwards compatible with"
  var LONECARET = R++;
  src[LONECARET] = '(?:\\^)';

  var CARETTRIM = R++;
  src[CARETTRIM] = '(\\s*)' + src[LONECARET] + '\\s+';
  re[CARETTRIM] = new RegExp(src[CARETTRIM], 'g');
  var caretTrimReplace = '$1^';

  var CARET = R++;
  src[CARET] = '^' + src[LONECARET] + src[XRANGEPLAIN] + '$';
  var CARETLOOSE = R++;
  src[CARETLOOSE] = '^' + src[LONECARET] + src[XRANGEPLAINLOOSE] + '$';

  // A simple gt/lt/eq thing, or just "" to indicate "any version"
  var COMPARATORLOOSE = R++;
  src[COMPARATORLOOSE] = '^' + src[GTLT] + '\\s*(' + LOOSEPLAIN + ')$|^$';
  var COMPARATOR = R++;
  src[COMPARATOR] = '^' + src[GTLT] + '\\s*(' + FULLPLAIN + ')$|^$';

  // An expression to strip any whitespace between the gtlt and the thing
  // it modifies, so that `> 1.2.3` ==> `>1.2.3`
  var COMPARATORTRIM = R++;
  src[COMPARATORTRIM] = '(\\s*)' + src[GTLT] + '\\s*(' + LOOSEPLAIN + '|' + src[XRANGEPLAIN] + ')';

  // this one has to use the /g flag
  re[COMPARATORTRIM] = new RegExp(src[COMPARATORTRIM], 'g');
  var comparatorTrimReplace = '$1$2$3';

  // Something like `1.2.3 - 1.2.4`
  // Note that these all use the loose form, because they'll be
  // checked against either the strict or loose comparator form
  // later.
  var HYPHENRANGE = R++;
  src[HYPHENRANGE] = '^\\s*(' + src[XRANGEPLAIN] + ')' + '\\s+-\\s+' + '(' + src[XRANGEPLAIN] + ')' + '\\s*$';

  var HYPHENRANGELOOSE = R++;
  src[HYPHENRANGELOOSE] = '^\\s*(' + src[XRANGEPLAINLOOSE] + ')' + '\\s+-\\s+' + '(' + src[XRANGEPLAINLOOSE] + ')' + '\\s*$';

  // Star ranges basically just allow anything at all.
  var STAR = R++;
  src[STAR] = '(<|>)?=?\\s*\\*';

  // Compile to actual regexp objects.
  // All are flag-free, unless they were created above with a flag.
  for (var i = 0; i < R; i++) {
    debug(i, src[i]);
    if (!re[i]) re[i] = new RegExp(src[i]);
  }

  exports.parse = parse;
  function parse(version, loose) {
    if (version instanceof SemVer) return version;

    if (typeof version !== 'string') return null;

    if (version.length > MAX_LENGTH) return null;

    var r = loose ? re[LOOSE] : re[FULL];
    if (!r.test(version)) return null;

    try {
      return new SemVer(version, loose);
    } catch (er) {
      return null;
    }
  }

  exports.valid = valid;
  function valid(version, loose) {
    var v = parse(version, loose);
    return v ? v.version : null;
  }

  exports.clean = clean;
  function clean(version, loose) {
    var s = parse(version.trim().replace(/^[=v]+/, ''), loose);
    return s ? s.version : null;
  }

  exports.SemVer = SemVer;

  function SemVer(version, loose) {
    if (version instanceof SemVer) {
      if (version.loose === loose) return version;else version = version.version;
    } else if (typeof version !== 'string') {
      throw new TypeError('Invalid Version: ' + version);
    }

    if (version.length > MAX_LENGTH) throw new TypeError('version is longer than ' + MAX_LENGTH + ' characters');

    if (!(this instanceof SemVer)) return new SemVer(version, loose);

    debug('SemVer', version, loose);
    this.loose = loose;
    var m = version.trim().match(loose ? re[LOOSE] : re[FULL]);

    if (!m) throw new TypeError('Invalid Version: ' + version);

    this.raw = version;

    // these are actually numbers
    this.major = +m[1];
    this.minor = +m[2];
    this.patch = +m[3];

    if (this.major > MAX_SAFE_INTEGER || this.major < 0) throw new TypeError('Invalid major version');

    if (this.minor > MAX_SAFE_INTEGER || this.minor < 0) throw new TypeError('Invalid minor version');

    if (this.patch > MAX_SAFE_INTEGER || this.patch < 0) throw new TypeError('Invalid patch version');

    // numberify any prerelease numeric ids
    if (!m[4]) this.prerelease = [];else this.prerelease = m[4].split('.').map(function (id) {
      if (/^[0-9]+$/.test(id)) {
        var num = +id;
        if (num >= 0 && num < MAX_SAFE_INTEGER) return num;
      }
      return id;
    });

    this.build = m[5] ? m[5].split('.') : [];
    this.format();
  }

  SemVer.prototype.format = function () {
    this.version = this.major + '.' + this.minor + '.' + this.patch;
    if (this.prerelease.length) this.version += '-' + this.prerelease.join('.');
    return this.version;
  };

  SemVer.prototype.toString = function () {
    return this.version;
  };

  SemVer.prototype.compare = function (other) {
    debug('SemVer.compare', this.version, this.loose, other);
    if (!(other instanceof SemVer)) other = new SemVer(other, this.loose);

    return this.compareMain(other) || this.comparePre(other);
  };

  SemVer.prototype.compareMain = function (other) {
    if (!(other instanceof SemVer)) other = new SemVer(other, this.loose);

    return compareIdentifiers(this.major, other.major) || compareIdentifiers(this.minor, other.minor) || compareIdentifiers(this.patch, other.patch);
  };

  SemVer.prototype.comparePre = function (other) {
    if (!(other instanceof SemVer)) other = new SemVer(other, this.loose);

    // NOT having a prerelease is > having one
    if (this.prerelease.length && !other.prerelease.length) return -1;else if (!this.prerelease.length && other.prerelease.length) return 1;else if (!this.prerelease.length && !other.prerelease.length) return 0;

    var i = 0;
    do {
      var a = this.prerelease[i];
      var b = other.prerelease[i];
      debug('prerelease compare', i, a, b);
      if (a === undefined && b === undefined) return 0;else if (b === undefined) return 1;else if (a === undefined) return -1;else if (a === b) continue;else return compareIdentifiers(a, b);
    } while (++i);
  };

  // preminor will bump the version up to the next minor release, and immediately
  // down to pre-release. premajor and prepatch work the same way.
  SemVer.prototype.inc = function (release, identifier) {
    switch (release) {
      case 'premajor':
        this.prerelease.length = 0;
        this.patch = 0;
        this.minor = 0;
        this.major++;
        this.inc('pre', identifier);
        break;
      case 'preminor':
        this.prerelease.length = 0;
        this.patch = 0;
        this.minor++;
        this.inc('pre', identifier);
        break;
      case 'prepatch':
        // If this is already a prerelease, it will bump to the next version
        // drop any prereleases that might already exist, since they are not
        // relevant at this point.
        this.prerelease.length = 0;
        this.inc('patch', identifier);
        this.inc('pre', identifier);
        break;
      // If the input is a non-prerelease version, this acts the same as
      // prepatch.
      case 'prerelease':
        if (this.prerelease.length === 0) this.inc('patch', identifier);
        this.inc('pre', identifier);
        break;

      case 'major':
        // If this is a pre-major version, bump up to the same major version.
        // Otherwise increment major.
        // 1.0.0-5 bumps to 1.0.0
        // 1.1.0 bumps to 2.0.0
        if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) this.major++;
        this.minor = 0;
        this.patch = 0;
        this.prerelease = [];
        break;
      case 'minor':
        // If this is a pre-minor version, bump up to the same minor version.
        // Otherwise increment minor.
        // 1.2.0-5 bumps to 1.2.0
        // 1.2.1 bumps to 1.3.0
        if (this.patch !== 0 || this.prerelease.length === 0) this.minor++;
        this.patch = 0;
        this.prerelease = [];
        break;
      case 'patch':
        // If this is not a pre-release version, it will increment the patch.
        // If it is a pre-release it will bump up to the same patch version.
        // 1.2.0-5 patches to 1.2.0
        // 1.2.0 patches to 1.2.1
        if (this.prerelease.length === 0) this.patch++;
        this.prerelease = [];
        break;
      // This probably shouldn't be used publicly.
      // 1.0.0 "pre" would become 1.0.0-0 which is the wrong direction.
      case 'pre':
        if (this.prerelease.length === 0) this.prerelease = [0];else {
          var i = this.prerelease.length;
          while (--i >= 0) {
            if (typeof this.prerelease[i] === 'number') {
              this.prerelease[i]++;
              i = -2;
            }
          }
          if (i === -1) // didn't increment anything
            this.prerelease.push(0);
        }
        if (identifier) {
          // 1.2.0-beta.1 bumps to 1.2.0-beta.2,
          // 1.2.0-beta.fooblz or 1.2.0-beta bumps to 1.2.0-beta.0
          if (this.prerelease[0] === identifier) {
            if (isNaN(this.prerelease[1])) this.prerelease = [identifier, 0];
          } else this.prerelease = [identifier, 0];
        }
        break;

      default:
        throw new Error('invalid increment argument: ' + release);
    }
    this.format();
    this.raw = this.version;
    return this;
  };

  exports.inc = inc;
  function inc(version, release, loose, identifier) {
    if (typeof loose === 'string') {
      identifier = loose;
      loose = undefined;
    }

    try {
      return new SemVer(version, loose).inc(release, identifier).version;
    } catch (er) {
      return null;
    }
  }

  exports.diff = diff;
  function diff(version1, version2) {
    if (eq(version1, version2)) {
      return null;
    } else {
      var v1 = parse(version1);
      var v2 = parse(version2);
      if (v1.prerelease.length || v2.prerelease.length) {
        for (var key in v1) {
          if (key === 'major' || key === 'minor' || key === 'patch') {
            if (v1[key] !== v2[key]) {
              return 'pre' + key;
            }
          }
        }
        return 'prerelease';
      }
      for (var key in v1) {
        if (key === 'major' || key === 'minor' || key === 'patch') {
          if (v1[key] !== v2[key]) {
            return key;
          }
        }
      }
    }
  }

  exports.compareIdentifiers = compareIdentifiers;

  var numeric = /^[0-9]+$/;
  function compareIdentifiers(a, b) {
    var anum = numeric.test(a);
    var bnum = numeric.test(b);

    if (anum && bnum) {
      a = +a;
      b = +b;
    }

    return anum && !bnum ? -1 : bnum && !anum ? 1 : a < b ? -1 : a > b ? 1 : 0;
  }

  exports.rcompareIdentifiers = rcompareIdentifiers;
  function rcompareIdentifiers(a, b) {
    return compareIdentifiers(b, a);
  }

  exports.major = major;
  function major(a, loose) {
    return new SemVer(a, loose).major;
  }

  exports.minor = minor;
  function minor(a, loose) {
    return new SemVer(a, loose).minor;
  }

  exports.patch = patch;
  function patch(a, loose) {
    return new SemVer(a, loose).patch;
  }

  exports.compare = compare;
  function compare(a, b, loose) {
    return new SemVer(a, loose).compare(new SemVer(b, loose));
  }

  exports.compareLoose = compareLoose;
  function compareLoose(a, b) {
    return compare(a, b, true);
  }

  exports.rcompare = rcompare;
  function rcompare(a, b, loose) {
    return compare(b, a, loose);
  }

  exports.sort = sort;
  function sort(list, loose) {
    return list.sort(function (a, b) {
      return exports.compare(a, b, loose);
    });
  }

  exports.rsort = rsort;
  function rsort(list, loose) {
    return list.sort(function (a, b) {
      return exports.rcompare(a, b, loose);
    });
  }

  exports.gt = gt;
  function gt(a, b, loose) {
    return compare(a, b, loose) > 0;
  }

  exports.lt = lt;
  function lt(a, b, loose) {
    return compare(a, b, loose) < 0;
  }

  exports.eq = eq;
  function eq(a, b, loose) {
    return compare(a, b, loose) === 0;
  }

  exports.neq = neq;
  function neq(a, b, loose) {
    return compare(a, b, loose) !== 0;
  }

  exports.gte = gte;
  function gte(a, b, loose) {
    return compare(a, b, loose) >= 0;
  }

  exports.lte = lte;
  function lte(a, b, loose) {
    return compare(a, b, loose) <= 0;
  }

  exports.cmp = cmp;
  function cmp(a, op, b, loose) {
    var ret;
    switch (op) {
      case '===':
        if (typeof a === 'object') a = a.version;
        if (typeof b === 'object') b = b.version;
        ret = a === b;
        break;
      case '!==':
        if (typeof a === 'object') a = a.version;
        if (typeof b === 'object') b = b.version;
        ret = a !== b;
        break;
      case '':case '=':case '==':
        ret = eq(a, b, loose);break;
      case '!=':
        ret = neq(a, b, loose);break;
      case '>':
        ret = gt(a, b, loose);break;
      case '>=':
        ret = gte(a, b, loose);break;
      case '<':
        ret = lt(a, b, loose);break;
      case '<=':
        ret = lte(a, b, loose);break;
      default:
        throw new TypeError('Invalid operator: ' + op);
    }
    return ret;
  }

  exports.Comparator = Comparator;
  function Comparator(comp, loose) {
    if (comp instanceof Comparator) {
      if (comp.loose === loose) return comp;else comp = comp.value;
    }

    if (!(this instanceof Comparator)) return new Comparator(comp, loose);

    debug('comparator', comp, loose);
    this.loose = loose;
    this.parse(comp);

    if (this.semver === ANY) this.value = '';else this.value = this.operator + this.semver.version;

    debug('comp', this);
  }

  var ANY = {};
  Comparator.prototype.parse = function (comp) {
    var r = this.loose ? re[COMPARATORLOOSE] : re[COMPARATOR];
    var m = comp.match(r);

    if (!m) throw new TypeError('Invalid comparator: ' + comp);

    this.operator = m[1];
    if (this.operator === '=') this.operator = '';

    // if it literally is just '>' or '' then allow anything.
    if (!m[2]) this.semver = ANY;else this.semver = new SemVer(m[2], this.loose);
  };

  Comparator.prototype.toString = function () {
    return this.value;
  };

  Comparator.prototype.test = function (version) {
    debug('Comparator.test', version, this.loose);

    if (this.semver === ANY) return true;

    if (typeof version === 'string') version = new SemVer(version, this.loose);

    return cmp(version, this.operator, this.semver, this.loose);
  };

  Comparator.prototype.intersects = function (comp, loose) {
    if (!(comp instanceof Comparator)) {
      throw new TypeError('a Comparator is required');
    }

    var rangeTmp;

    if (this.operator === '') {
      rangeTmp = new Range(comp.value, loose);
      return satisfies(this.value, rangeTmp, loose);
    } else if (comp.operator === '') {
      rangeTmp = new Range(this.value, loose);
      return satisfies(comp.semver, rangeTmp, loose);
    }

    var sameDirectionIncreasing = (this.operator === '>=' || this.operator === '>') && (comp.operator === '>=' || comp.operator === '>');
    var sameDirectionDecreasing = (this.operator === '<=' || this.operator === '<') && (comp.operator === '<=' || comp.operator === '<');
    var sameSemVer = this.semver.version === comp.semver.version;
    var differentDirectionsInclusive = (this.operator === '>=' || this.operator === '<=') && (comp.operator === '>=' || comp.operator === '<=');
    var oppositeDirectionsLessThan = cmp(this.semver, '<', comp.semver, loose) && (this.operator === '>=' || this.operator === '>') && (comp.operator === '<=' || comp.operator === '<');
    var oppositeDirectionsGreaterThan = cmp(this.semver, '>', comp.semver, loose) && (this.operator === '<=' || this.operator === '<') && (comp.operator === '>=' || comp.operator === '>');

    return sameDirectionIncreasing || sameDirectionDecreasing || sameSemVer && differentDirectionsInclusive || oppositeDirectionsLessThan || oppositeDirectionsGreaterThan;
  };

  exports.Range = Range;
  function Range(range, loose) {
    if (range instanceof Range) {
      if (range.loose === loose) {
        return range;
      } else {
        return new Range(range.raw, loose);
      }
    }

    if (range instanceof Comparator) {
      return new Range(range.value, loose);
    }

    if (!(this instanceof Range)) return new Range(range, loose);

    this.loose = loose;

    // First, split based on boolean or ||
    this.raw = range;
    this.set = range.split(/\s*\|\|\s*/).map(function (range) {
      return this.parseRange(range.trim());
    }, this).filter(function (c) {
      // throw out any that are not relevant for whatever reason
      return c.length;
    });

    if (!this.set.length) {
      throw new TypeError('Invalid SemVer Range: ' + range);
    }

    this.format();
  }

  Range.prototype.format = function () {
    this.range = this.set.map(function (comps) {
      return comps.join(' ').trim();
    }).join('||').trim();
    return this.range;
  };

  Range.prototype.toString = function () {
    return this.range;
  };

  Range.prototype.parseRange = function (range) {
    var loose = this.loose;
    range = range.trim();
    debug('range', range, loose);
    // `1.2.3 - 1.2.4` => `>=1.2.3 <=1.2.4`
    var hr = loose ? re[HYPHENRANGELOOSE] : re[HYPHENRANGE];
    range = range.replace(hr, hyphenReplace);
    debug('hyphen replace', range);
    // `> 1.2.3 < 1.2.5` => `>1.2.3 <1.2.5`
    range = range.replace(re[COMPARATORTRIM], comparatorTrimReplace);
    debug('comparator trim', range, re[COMPARATORTRIM]);

    // `~ 1.2.3` => `~1.2.3`
    range = range.replace(re[TILDETRIM], tildeTrimReplace);

    // `^ 1.2.3` => `^1.2.3`
    range = range.replace(re[CARETTRIM], caretTrimReplace);

    // normalize spaces
    range = range.split(/\s+/).join(' ');

    // At this point, the range is completely trimmed and
    // ready to be split into comparators.

    var compRe = loose ? re[COMPARATORLOOSE] : re[COMPARATOR];
    var set = range.split(' ').map(function (comp) {
      return parseComparator(comp, loose);
    }).join(' ').split(/\s+/);
    if (this.loose) {
      // in loose mode, throw out any that are not valid comparators
      set = set.filter(function (comp) {
        return !!comp.match(compRe);
      });
    }
    set = set.map(function (comp) {
      return new Comparator(comp, loose);
    });

    return set;
  };

  Range.prototype.intersects = function (range, loose) {
    if (!(range instanceof Range)) {
      throw new TypeError('a Range is required');
    }

    return this.set.some(function (thisComparators) {
      return thisComparators.every(function (thisComparator) {
        return range.set.some(function (rangeComparators) {
          return rangeComparators.every(function (rangeComparator) {
            return thisComparator.intersects(rangeComparator, loose);
          });
        });
      });
    });
  };

  // Mostly just for testing and legacy API reasons
  exports.toComparators = toComparators;
  function toComparators(range, loose) {
    return new Range(range, loose).set.map(function (comp) {
      return comp.map(function (c) {
        return c.value;
      }).join(' ').trim().split(' ');
    });
  }

  // comprised of xranges, tildes, stars, and gtlt's at this point.
  // already replaced the hyphen ranges
  // turn into a set of JUST comparators.
  function parseComparator(comp, loose) {
    debug('comp', comp);
    comp = replaceCarets(comp, loose);
    debug('caret', comp);
    comp = replaceTildes(comp, loose);
    debug('tildes', comp);
    comp = replaceXRanges(comp, loose);
    debug('xrange', comp);
    comp = replaceStars(comp, loose);
    debug('stars', comp);
    return comp;
  }

  function isX(id) {
    return !id || id.toLowerCase() === 'x' || id === '*';
  }

  // ~, ~> --> * (any, kinda silly)
  // ~2, ~2.x, ~2.x.x, ~>2, ~>2.x ~>2.x.x --> >=2.0.0 <3.0.0
  // ~2.0, ~2.0.x, ~>2.0, ~>2.0.x --> >=2.0.0 <2.1.0
  // ~1.2, ~1.2.x, ~>1.2, ~>1.2.x --> >=1.2.0 <1.3.0
  // ~1.2.3, ~>1.2.3 --> >=1.2.3 <1.3.0
  // ~1.2.0, ~>1.2.0 --> >=1.2.0 <1.3.0
  function replaceTildes(comp, loose) {
    return comp.trim().split(/\s+/).map(function (comp) {
      return replaceTilde(comp, loose);
    }).join(' ');
  }

  function replaceTilde(comp, loose) {
    var r = loose ? re[TILDELOOSE] : re[TILDE];
    return comp.replace(r, function (_, M, m, p, pr) {
      debug('tilde', comp, _, M, m, p, pr);
      var ret;

      if (isX(M)) ret = '';else if (isX(m)) ret = '>=' + M + '.0.0 <' + (+M + 1) + '.0.0';else if (isX(p))
        // ~1.2 == >=1.2.0 <1.3.0
        ret = '>=' + M + '.' + m + '.0 <' + M + '.' + (+m + 1) + '.0';else if (pr) {
        debug('replaceTilde pr', pr);
        if (pr.charAt(0) !== '-') pr = '-' + pr;
        ret = '>=' + M + '.' + m + '.' + p + pr + ' <' + M + '.' + (+m + 1) + '.0';
      } else
        // ~1.2.3 == >=1.2.3 <1.3.0
        ret = '>=' + M + '.' + m + '.' + p + ' <' + M + '.' + (+m + 1) + '.0';

      debug('tilde return', ret);
      return ret;
    });
  }

  // ^ --> * (any, kinda silly)
  // ^2, ^2.x, ^2.x.x --> >=2.0.0 <3.0.0
  // ^2.0, ^2.0.x --> >=2.0.0 <3.0.0
  // ^1.2, ^1.2.x --> >=1.2.0 <2.0.0
  // ^1.2.3 --> >=1.2.3 <2.0.0
  // ^1.2.0 --> >=1.2.0 <2.0.0
  function replaceCarets(comp, loose) {
    return comp.trim().split(/\s+/).map(function (comp) {
      return replaceCaret(comp, loose);
    }).join(' ');
  }

  function replaceCaret(comp, loose) {
    debug('caret', comp, loose);
    var r = loose ? re[CARETLOOSE] : re[CARET];
    return comp.replace(r, function (_, M, m, p, pr) {
      debug('caret', comp, _, M, m, p, pr);
      var ret;

      if (isX(M)) ret = '';else if (isX(m)) ret = '>=' + M + '.0.0 <' + (+M + 1) + '.0.0';else if (isX(p)) {
        if (M === '0') ret = '>=' + M + '.' + m + '.0 <' + M + '.' + (+m + 1) + '.0';else ret = '>=' + M + '.' + m + '.0 <' + (+M + 1) + '.0.0';
      } else if (pr) {
        debug('replaceCaret pr', pr);
        if (pr.charAt(0) !== '-') pr = '-' + pr;
        if (M === '0') {
          if (m === '0') ret = '>=' + M + '.' + m + '.' + p + pr + ' <' + M + '.' + m + '.' + (+p + 1);else ret = '>=' + M + '.' + m + '.' + p + pr + ' <' + M + '.' + (+m + 1) + '.0';
        } else ret = '>=' + M + '.' + m + '.' + p + pr + ' <' + (+M + 1) + '.0.0';
      } else {
        debug('no pr');
        if (M === '0') {
          if (m === '0') ret = '>=' + M + '.' + m + '.' + p + ' <' + M + '.' + m + '.' + (+p + 1);else ret = '>=' + M + '.' + m + '.' + p + ' <' + M + '.' + (+m + 1) + '.0';
        } else ret = '>=' + M + '.' + m + '.' + p + ' <' + (+M + 1) + '.0.0';
      }

      debug('caret return', ret);
      return ret;
    });
  }

  function replaceXRanges(comp, loose) {
    debug('replaceXRanges', comp, loose);
    return comp.split(/\s+/).map(function (comp) {
      return replaceXRange(comp, loose);
    }).join(' ');
  }

  function replaceXRange(comp, loose) {
    comp = comp.trim();
    var r = loose ? re[XRANGELOOSE] : re[XRANGE];
    return comp.replace(r, function (ret, gtlt, M, m, p, pr) {
      debug('xRange', comp, ret, gtlt, M, m, p, pr);
      var xM = isX(M);
      var xm = xM || isX(m);
      var xp = xm || isX(p);
      var anyX = xp;

      if (gtlt === '=' && anyX) gtlt = '';

      if (xM) {
        if (gtlt === '>' || gtlt === '<') {
          // nothing is allowed
          ret = '<0.0.0';
        } else {
          // nothing is forbidden
          ret = '*';
        }
      } else if (gtlt && anyX) {
        // replace X with 0
        if (xm) m = 0;
        if (xp) p = 0;

        if (gtlt === '>') {
          // >1 => >=2.0.0
          // >1.2 => >=1.3.0
          // >1.2.3 => >= 1.2.4
          gtlt = '>=';
          if (xm) {
            M = +M + 1;
            m = 0;
            p = 0;
          } else if (xp) {
            m = +m + 1;
            p = 0;
          }
        } else if (gtlt === '<=') {
          // <=0.7.x is actually <0.8.0, since any 0.7.x should
          // pass.  Similarly, <=7.x is actually <8.0.0, etc.
          gtlt = '<';
          if (xm) M = +M + 1;else m = +m + 1;
        }

        ret = gtlt + M + '.' + m + '.' + p;
      } else if (xm) {
        ret = '>=' + M + '.0.0 <' + (+M + 1) + '.0.0';
      } else if (xp) {
        ret = '>=' + M + '.' + m + '.0 <' + M + '.' + (+m + 1) + '.0';
      }

      debug('xRange return', ret);

      return ret;
    });
  }

  // Because * is AND-ed with everything else in the comparator,
  // and '' means "any version", just remove the *s entirely.
  function replaceStars(comp, loose) {
    debug('replaceStars', comp, loose);
    // Looseness is ignored here.  star is always as loose as it gets!
    return comp.trim().replace(re[STAR], '');
  }

  // This function is passed to string.replace(re[HYPHENRANGE])
  // M, m, patch, prerelease, build
  // 1.2 - 3.4.5 => >=1.2.0 <=3.4.5
  // 1.2.3 - 3.4 => >=1.2.0 <3.5.0 Any 3.4.x will do
  // 1.2 - 3.4 => >=1.2.0 <3.5.0
  function hyphenReplace($0, from, fM, fm, fp, fpr, fb, to, tM, tm, tp, tpr, tb) {

    if (isX(fM)) from = '';else if (isX(fm)) from = '>=' + fM + '.0.0';else if (isX(fp)) from = '>=' + fM + '.' + fm + '.0';else from = '>=' + from;

    if (isX(tM)) to = '';else if (isX(tm)) to = '<' + (+tM + 1) + '.0.0';else if (isX(tp)) to = '<' + tM + '.' + (+tm + 1) + '.0';else if (tpr) to = '<=' + tM + '.' + tm + '.' + tp + '-' + tpr;else to = '<=' + to;

    return (from + ' ' + to).trim();
  }

  // if ANY of the sets match ALL of its comparators, then pass
  Range.prototype.test = function (version) {
    if (!version) return false;

    if (typeof version === 'string') version = new SemVer(version, this.loose);

    for (var i = 0; i < this.set.length; i++) {
      if (testSet(this.set[i], version)) return true;
    }
    return false;
  };

  function testSet(set, version) {
    for (var i = 0; i < set.length; i++) {
      if (!set[i].test(version)) return false;
    }

    if (version.prerelease.length) {
      // Find the set of versions that are allowed to have prereleases
      // For example, ^1.2.3-pr.1 desugars to >=1.2.3-pr.1 <2.0.0
      // That should allow `1.2.3-pr.2` to pass.
      // However, `1.2.4-alpha.notready` should NOT be allowed,
      // even though it's within the range set by the comparators.
      for (var i = 0; i < set.length; i++) {
        debug(set[i].semver);
        if (set[i].semver === ANY) continue;

        if (set[i].semver.prerelease.length > 0) {
          var allowed = set[i].semver;
          if (allowed.major === version.major && allowed.minor === version.minor && allowed.patch === version.patch) return true;
        }
      }

      // Version has a -pre, but it's not one of the ones we like.
      return false;
    }

    return true;
  }

  exports.satisfies = satisfies;
  function satisfies(version, range, loose) {
    try {
      range = new Range(range, loose);
    } catch (er) {
      return false;
    }
    return range.test(version);
  }

  exports.maxSatisfying = maxSatisfying;
  function maxSatisfying(versions, range, loose) {
    var max = null;
    var maxSV = null;
    try {
      var rangeObj = new Range(range, loose);
    } catch (er) {
      return null;
    }
    versions.forEach(function (v) {
      if (rangeObj.test(v)) {
        // satisfies(v, range, loose)
        if (!max || maxSV.compare(v) === -1) {
          // compare(max, v, true)
          max = v;
          maxSV = new SemVer(max, loose);
        }
      }
    });
    return max;
  }

  exports.minSatisfying = minSatisfying;
  function minSatisfying(versions, range, loose) {
    var min = null;
    var minSV = null;
    try {
      var rangeObj = new Range(range, loose);
    } catch (er) {
      return null;
    }
    versions.forEach(function (v) {
      if (rangeObj.test(v)) {
        // satisfies(v, range, loose)
        if (!min || minSV.compare(v) === 1) {
          // compare(min, v, true)
          min = v;
          minSV = new SemVer(min, loose);
        }
      }
    });
    return min;
  }

  exports.validRange = validRange;
  function validRange(range, loose) {
    try {
      // Return '*' instead of '' so that truthiness works.
      // This will throw if it's invalid anyway
      return new Range(range, loose).range || '*';
    } catch (er) {
      return null;
    }
  }

  // Determine if version is less than all the versions possible in the range
  exports.ltr = ltr;
  function ltr(version, range, loose) {
    return outside(version, range, '<', loose);
  }

  // Determine if version is greater than all the versions possible in the range.
  exports.gtr = gtr;
  function gtr(version, range, loose) {
    return outside(version, range, '>', loose);
  }

  exports.outside = outside;
  function outside(version, range, hilo, loose) {
    version = new SemVer(version, loose);
    range = new Range(range, loose);

    var gtfn, ltefn, ltfn, comp, ecomp;
    switch (hilo) {
      case '>':
        gtfn = gt;
        ltefn = lte;
        ltfn = lt;
        comp = '>';
        ecomp = '>=';
        break;
      case '<':
        gtfn = lt;
        ltefn = gte;
        ltfn = gt;
        comp = '<';
        ecomp = '<=';
        break;
      default:
        throw new TypeError('Must provide a hilo val of "<" or ">"');
    }

    // If it satisifes the range it is not outside
    if (satisfies(version, range, loose)) {
      return false;
    }

    // From now on, variable terms are as if we're in "gtr" mode.
    // but note that everything is flipped for the "ltr" function.

    for (var i = 0; i < range.set.length; ++i) {
      var comparators = range.set[i];

      var high = null;
      var low = null;

      comparators.forEach(function (comparator) {
        if (comparator.semver === ANY) {
          comparator = new Comparator('>=0.0.0');
        }
        high = high || comparator;
        low = low || comparator;
        if (gtfn(comparator.semver, high.semver, loose)) {
          high = comparator;
        } else if (ltfn(comparator.semver, low.semver, loose)) {
          low = comparator;
        }
      });

      // If the edge version comparator has a operator then our version
      // isn't outside it
      if (high.operator === comp || high.operator === ecomp) {
        return false;
      }

      // If the lowest version comparator has an operator and our version
      // is less than it then it isn't higher than the range
      if ((!low.operator || low.operator === comp) && ltefn(version, low.semver)) {
        return false;
      } else if (low.operator === ecomp && ltfn(version, low.semver)) {
        return false;
      }
    }
    return true;
  }

  exports.prerelease = prerelease;
  function prerelease(version, loose) {
    var parsed = parse(version, loose);
    return parsed && parsed.prerelease.length ? parsed.prerelease : null;
  }

  exports.intersects = intersects;
  function intersects(r1, r2, loose) {
    r1 = new Range(r1, loose);
    r2 = new Range(r2, loose);
    return r1.intersects(r2);
  }

  exports.coerce = coerce;
  function coerce(version) {
    if (version instanceof SemVer) return version;

    if (typeof version !== 'string') return null;

    var match = version.match(re[COERCE]);

    if (match == null) return null;

    return parse((match[1] || '0') + '.' + (match[2] || '0') + '.' + (match[3] || '0'));
  }
});
(function() {
var define = $__System.amdDefine;
define("25", ["require", "exports", "24"], function(require, exports, semver_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var RELEASE_REGEXP = /^((.+)\-)?(\d+\.\d+\.\d+(\-SNAPSHOT)?)$/gi;
  var Comparison;
  (function(Comparison) {
    Comparison[Comparison["GREATER"] = 1] = "GREATER";
    Comparison[Comparison["LOWER"] = -1] = "LOWER";
    Comparison[Comparison["EQUALS"] = 1] = "EQUALS";
  })(Comparison = exports.Comparison || (exports.Comparison = {}));
  var SemverUtils = (function() {
    function SemverUtils() {}
    SemverUtils.version = function(release) {
      var match = new RegExp(RELEASE_REGEXP).exec(release);
      return match ? match[3] : null;
    };
    SemverUtils.compare = function(r1, r2) {
      return semver_1.compare(SemverUtils.version(r1), SemverUtils.version(r2));
    };
    return SemverUtils;
  }());
  exports.SemverUtils = SemverUtils;
});

})();
(function() {
var define = $__System.amdDefine;
define("22", ["require", "exports"], function(require, exports) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var TimerUtils = (function() {
    function TimerUtils() {}
    TimerUtils.wait = function(ms) {
      return new Promise(function(resolve) {
        return setTimeout(function() {
          return resolve();
        }, ms);
      });
    };
    return TimerUtils;
  }());
  exports.TimerUtils = TimerUtils;
});

})();
(function() {
var define = $__System.amdDefine;
define("26", ["require", "exports", "4", "5", "27", "19", "21", "23", "25", "22"], function(require, exports, tslib_1, context_1, user_choice_1, error_1, orchestration_scanner_1, orchestration_methods_1, semver_utils_1, timer_utils_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  exports.MAX_UPDATE_RETRY_TIMES = 1;
  var OrchestrationStarter = (function() {
    function OrchestrationStarter(reporter, scanner, methods, metadata) {
      this.reporter = reporter;
      this.scanner = scanner;
      this.methods = methods;
      this.metadata = metadata;
    }
    OrchestrationStarter.prototype.start = function() {
      if (!this.cache) {
        return this.restart();
      }
      return this.cache;
    };
    OrchestrationStarter.prototype.restart = function() {
      return this.cache = this.scan();
    };
    OrchestrationStarter.prototype.scan = function(retryTimes) {
      if (retryTimes === void 0) {
        retryTimes = 0;
      }
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var searching,
            info,
            e_1;
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              searching = this.reporter.alert.searching();
              _a.label = 1;
            case 1:
              _a.trys.push([1, 3, 4, 5]);
              return [4, this.scanner.scan()];
            case 2:
              info = _a.sent();
              return [3, 5];
            case 3:
              e_1 = _a.sent();
              return [2, this.userChoice()];
            case 4:
              searching.close();
              return [7];
            case 5:
              if (!(semver_utils_1.SemverUtils.compare(info.release, this.metadata.release) === semver_utils_1.Comparison.LOWER))
                return [3, 8];
              if (retryTimes > exports.MAX_UPDATE_RETRY_TIMES) {
                this.reporter.alert.error(new error_1.UpdateCicleError());
                return [2, info];
              }
              return [4, this.update(info)];
            case 6:
              _a.sent();
              return [4, this.scan(retryTimes + 1)];
            case 7:
              return [2, _a.sent()];
            case 8:
              return [2, info];
          }
        });
      });
    };
    OrchestrationStarter.prototype.update = function(info) {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var updating;
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              updating = this.reporter.alert.updating();
              _a.label = 1;
            case 1:
              _a.trys.push([1, , 5, 6]);
              return [4, this.methods.install(info, this.metadata)];
            case 2:
              _a.sent();
              return [4, this.methods.shutdown(info)];
            case 3:
              _a.sent();
              return [4, timer_utils_1.TimerUtils.wait(2000)];
            case 4:
              _a.sent();
              return [3, 6];
            case 5:
              updating.close();
              return [7];
            case 6:
              return [2];
          }
        });
      });
    };
    OrchestrationStarter.prototype.userChoice = function() {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var answer,
            _a;
        return tslib_1.__generator(this, function(_b) {
          switch (_b.label) {
            case 0:
              return [4, this.reporter.wait.userChoice()];
            case 1:
              answer = _b.sent();
              _a = answer;
              switch (_a) {
                case user_choice_1.UserChoice.DOWNLOAD:
                  return [3, 2];
                case user_choice_1.UserChoice.RETRY:
                  return [3, 4];
                case user_choice_1.UserChoice.CANCEL:
                  return [3, 5];
              }
              return [3, 6];
            case 2:
              return [4, this.download()];
            case 3:
              _b.sent();
              return [2, this.scan()];
            case 4:
              return [2, this.scan()];
            case 5:
              throw new error_1.UnsupportedOperationError('user choice cancel');
            case 6:
              throw new error_1.UnsupportedOperationError('unknow choice');
          }
        });
      });
    };
    OrchestrationStarter.prototype.download = function() {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              return [4, this.methods.download()];
            case 1:
              _a.sent();
              return [4, this.reporter.wait.userInstall()];
            case 2:
              _a.sent();
              return [2];
          }
        });
      });
    };
    OrchestrationStarter = tslib_1.__decorate([context_1.injectable(), tslib_1.__param(0, context_1.inject(context_1.Types.Template)), tslib_1.__param(1, context_1.inject(context_1.Types.OrchestrationScanner)), tslib_1.__param(2, context_1.inject(context_1.Types.OrchestrationMethods)), tslib_1.__param(3, context_1.inject(context_1.Types.OrchestrationMetadata)), tslib_1.__metadata("design:paramtypes", [Object, orchestration_scanner_1.OrchestrationScanner, orchestration_methods_1.OrchestrationMethods, Object])], OrchestrationStarter);
    return OrchestrationStarter;
  }());
  exports.OrchestrationStarter = OrchestrationStarter;
});

})();
(function() {
var define = $__System.amdDefine;
define("23", ["require", "exports", "4", "28", "5", "20", "19"], function(require, exports, tslib_1, http_service_1, context_1, browser_utils_1, error_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var Methods;
  (function(Methods) {
    Methods[Methods["INFO"] = 0] = "INFO";
    Methods[Methods["START"] = 1] = "START";
    Methods[Methods["INSTALL"] = 2] = "INSTALL";
  })(Methods = exports.Methods || (exports.Methods = {}));
  var OrchestrationMethods = (function() {
    function OrchestrationMethods(http, metadata) {
      this.http = http;
      this.metadata = metadata;
    }
    OrchestrationMethods.prototype.info = function(orchestration, service) {
      var path = !service ? '' : "modules/" + service.release;
      return this.http.get(orchestration._links.self.href + "/" + path, {
        params: {version: this.metadata.release},
        headers: {'Authentication': "TOKEN " + orchestration.token}
      }).send().then(function(_a) {
        var responseText = _a.responseText;
        return JSON.parse(responseText);
      });
    };
    OrchestrationMethods.prototype.start = function(orchestration, service) {
      return this.http.post(orchestration._links.self.href + "/modules/" + service.release + "/start", {
        params: {version: this.metadata.release},
        headers: {'Authentication': "TOKEN " + orchestration.token}
      }).send().then(function(_a) {
        var responseText = _a.responseText;
        return JSON.parse(responseText);
      }).catch(function(err) {
        if (err instanceof XMLHttpRequest && err.status === 406) {
          return JSON.parse(err.responseText);
        }
        throw err;
      });
      ;
    };
    OrchestrationMethods.prototype.install = function(orchestration, service) {
      var _this = this;
      return this.getBlob(service).then(function(installer) {
        return _this.upload(orchestration, service, installer);
      });
    };
    OrchestrationMethods.prototype.upload = function(orchestration, _a, blob) {
      var release = _a.release;
      var data = new FormData();
      data.append('file', blob);
      return this.http.post(orchestration._links.self.href + "/modules/" + release, {
        params: {version: this.metadata.release},
        headers: {'Authentication': "TOKEN " + orchestration.token}
      }).send(data).then(function(_a) {
        var responseText = _a.responseText;
        return JSON.parse(responseText);
      }).catch(function(err) {
        if (err instanceof XMLHttpRequest && err.status === 409) {
          return JSON.parse(err.responseText);
        }
        throw err;
      });
    };
    OrchestrationMethods.prototype.download = function() {
      var path = browser_utils_1.BrowserUtils.getPath(this.metadata.name);
      var uri = path + "/bin/" + this.metadata.release + "-full." + browser_utils_1.BrowserUtils.getExtension();
      window.open(uri);
      return Promise.resolve();
    };
    OrchestrationMethods.prototype.getBlob = function(service) {
      var extension = browser_utils_1.BrowserUtils.getExtension();
      var path = browser_utils_1.BrowserUtils.getPath(service.name);
      return this.http.get(path + "/bin/" + service.release + "." + extension, {
        params: {version: this.metadata.release},
        responseType: 'blob'
      }).send().then(function(_a) {
        var response = _a.response;
        return response;
      }).catch(function(response) {
        if (response.status === 404) {
          throw new error_1.UnsupportedOperationalSystemError();
        }
        throw response;
      });
    };
    OrchestrationMethods.prototype.shutdown = function(info) {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var err_1;
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              _a.trys.push([0, 2, , 3]);
              return [4, this.http.post(info._links.self.href + "/shutdown", {
                timeout: 200,
                params: {version: this.metadata.release},
                headers: {'Authentication': "TOKEN " + info.token}
              }).send()];
            case 1:
              _a.sent();
              return [3, 3];
            case 2:
              err_1 = _a.sent();
              return [3, 3];
            case 3:
              return [2];
          }
        });
      });
    };
    OrchestrationMethods = tslib_1.__decorate([context_1.injectable(), tslib_1.__param(0, context_1.inject(context_1.Types.HttpService)), tslib_1.__param(1, context_1.inject(context_1.Types.OrchestrationMetadata)), tslib_1.__metadata("design:paramtypes", [http_service_1.HttpService, Object])], OrchestrationMethods);
    return OrchestrationMethods;
  }());
  exports.OrchestrationMethods = OrchestrationMethods;
});

})();
(function() {
var define = $__System.amdDefine;
define("29", ["require", "exports", "4", "26", "23", "5"], function(require, exports, tslib_1, orchestration_starter_1, orchestration_methods_1, context_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var Orchestration = (function() {
    function Orchestration(starter, methods, reporter) {
      this.starter = starter;
      this.methods = methods;
      this.reporter = reporter;
    }
    Orchestration.prototype.afterStart = function(method) {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var orchestrationInfo,
            err_1,
            orchestrationInfo_1;
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              return [4, this.starter.start()];
            case 1:
              orchestrationInfo = _a.sent();
              _a.label = 2;
            case 2:
              _a.trys.push([2, 4, , 7]);
              return [4, method(orchestrationInfo)];
            case 3:
              return [2, _a.sent()];
            case 4:
              err_1 = _a.sent();
              return [4, this.starter.restart()];
            case 5:
              orchestrationInfo_1 = _a.sent();
              return [4, method(orchestrationInfo_1)];
            case 6:
              return [2, _a.sent()];
            case 7:
              return [2];
          }
        });
      });
    };
    Orchestration.prototype.alert = function(type, service, method) {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var alert;
        return tslib_1.__generator(this, function(_a) {
          switch (_a.label) {
            case 0:
              alert = this.reporter.alert[type](service);
              _a.label = 1;
            case 1:
              _a.trys.push([1, , 3, 4]);
              return [4, method()];
            case 2:
              return [2, _a.sent()];
            case 3:
              alert.close();
              return [7];
            case 4:
              return [2];
          }
        });
      });
    };
    Orchestration.prototype.info = function(service) {
      return tslib_1.__awaiter(this, void 0, void 0, function() {
        var _this = this;
        return tslib_1.__generator(this, function(_a) {
          return [2, this.afterStart(function(info) {
            return _this.methods.info(info, service);
          })];
        });
      });
    };
    Orchestration.prototype.start = function(service) {
      var _this = this;
      return this.afterStart(function(info) {
        return _this.alert('starting', service, function() {
          return _this.methods.start(info, service);
        });
      });
    };
    Orchestration.prototype.install = function(service) {
      var _this = this;
      return this.afterStart(function(info) {
        return _this.alert('installing', service, function() {
          return _this.methods.install(info, service);
        });
      });
    };
    Orchestration = tslib_1.__decorate([context_1.injectable(), tslib_1.__param(0, context_1.inject(context_1.Types.OrchestrationStarter)), tslib_1.__param(1, context_1.inject(context_1.Types.OrchestrationMethods)), tslib_1.__param(2, context_1.inject(context_1.Types.Template)), tslib_1.__metadata("design:paramtypes", [orchestration_starter_1.OrchestrationStarter, orchestration_methods_1.OrchestrationMethods, Object])], Orchestration);
    return Orchestration;
  }());
  exports.Orchestration = Orchestration;
});

})();
(function() {
var define = $__System.amdDefine;
define("2a", ["require", "exports", "4", "5", "1c", "29"], function(require, exports, tslib_1, context_1, service_starter_1, orchestration_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var ServiceStarterFactory = (function() {
    function ServiceStarterFactory(orchestration) {
      this.orchestration = orchestration;
    }
    ServiceStarterFactory.prototype.build = function(metadata) {
      return new service_starter_1.ServiceStarter(metadata, this.orchestration);
    };
    ServiceStarterFactory = tslib_1.__decorate([context_1.injectable(), tslib_1.__param(0, context_1.inject(context_1.Types.Orchestration)), tslib_1.__metadata("design:paramtypes", [orchestration_1.Orchestration])], ServiceStarterFactory);
    return ServiceStarterFactory;
  }());
  exports.ServiceStarterFactory = ServiceStarterFactory;
});

})();
(function() {
var define = $__System.amdDefine;
define("2b", ["require", "exports", "4", "28", "5", "2a", "19"], function(require, exports, tslib_1, http_service_1, context_1, service_starter_factory_1, error_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var AbstractService = (function() {
    function AbstractService(factory, httpService, reporter) {
      this.starter = factory.build(this.metadata());
      this.http = httpService;
      this.reporter = reporter;
    }
    AbstractService.prototype.info = function() {
      var _this = this;
      return this.starter.start().then(function(info) {
        return _this.http.get(info._links.self.href + "/", {
          params: {version: _this.metadata().release},
          headers: {'Authorization': "TOKEN " + info.token}
        }).send();
      }).then(function(_a) {
        var responseText = _a.responseText;
        return JSON.parse(responseText);
      });
    };
    AbstractService.prototype.run = function(callback) {
      var _this = this;
      return this.starter.start().then(function(info) {
        return callback(info).catch(function(err) {
          if (err instanceof XMLHttpRequest) {
            var _a = err,
                status_1 = _a.status,
                url = _a.url;
            if ([404, 0].indexOf(status_1) >= 0 && url.startsWith(info._links.self.href)) {
              throw new error_1.UnavailableServiceError(_this.metadata());
            }
          }
          throw err;
        });
      });
    };
    AbstractService = tslib_1.__decorate([context_1.injectable(), tslib_1.__param(0, context_1.inject(context_1.Types.ServiceStarterFactory)), tslib_1.__param(1, context_1.inject(context_1.Types.HttpService)), tslib_1.__param(2, context_1.inject(context_1.Types.Template)), tslib_1.__metadata("design:paramtypes", [service_starter_factory_1.ServiceStarterFactory, http_service_1.HttpService, Object])], AbstractService);
    return AbstractService;
  }());
  exports.AbstractService = AbstractService;
});

})();
(function() {
var define = $__System.amdDefine;
define("2c", ["require", "exports", "4", "2a", "1c", "2b"], function(require, exports, tslib_1, service_starter_factory_1, service_starter_1, service_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  tslib_1.__exportStar(service_starter_factory_1, exports);
  tslib_1.__exportStar(service_starter_1, exports);
  tslib_1.__exportStar(service_1, exports);
});

})();
(function() {
var define = $__System.amdDefine;
define("2d", ["require", "exports", "4", "20"], function(require, exports, tslib_1, browser_utils_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var HttpBatch = (function() {
    function HttpBatch(url, configuration) {
      if (configuration === void 0) {
        configuration = {};
      }
      var _a = configuration.method,
          method = _a === void 0 ? 'GET' : _a,
          headers = configuration.headers,
          params = configuration.params,
          config = tslib_1.__rest(configuration, ["method", "headers", "params"]);
      var encoded = params && browser_utils_1.BrowserUtils.encodeParams(params);
      if (encoded) {
        url += "?" + encoded;
      }
      var httpRequest = this.httpRequest = this.makeRequest(method, url);
      Object.assign(httpRequest, config);
      this.url = url;
      this.method = method;
      this.headers = headers;
    }
    HttpBatch.prototype.send = function(data) {
      var _this = this;
      var _a = this,
          httpRequest = _a.httpRequest,
          headers = _a.headers;
      this.setHeaders(headers);
      return new Promise(function(resolve, reject) {
        httpRequest.onreadystatechange = function() {
          if (httpRequest.readyState === 4) {
            var status_1 = _this.httpRequest.status;
            if (status_1 >= 200 && status_1 < 300) {
              resolve(httpRequest);
            }
            reject(httpRequest);
          }
        };
        httpRequest.send(data);
      });
    };
    HttpBatch.prototype.makeRequest = function(method, url) {
      var httpRequest = new XMLHttpRequest();
      httpRequest.open(method, url);
      Object.assign(httpRequest, {
        method: method,
        url: url
      });
      return httpRequest;
    };
    HttpBatch.prototype.setHeaders = function(headers) {
      var httpRequest = this.httpRequest;
      for (var i in headers) {
        if (headers.hasOwnProperty(i)) {
          httpRequest.setRequestHeader(i, headers[i]);
        }
      }
    };
    return HttpBatch;
  }());
  exports.HttpBatch = HttpBatch;
});

})();
(function() {
var define = $__System.amdDefine;
define("28", ["require", "exports", "4", "5", "2d"], function(require, exports, tslib_1, context_1, http_batch_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var HttpService = (function() {
    function HttpService() {
      this.defaults = {timeout: 30 * 1000};
    }
    HttpService.prototype.request = function(url, config) {
      var configuration = Object.assign({}, this.defaults, config);
      return new http_batch_1.HttpBatch(url, configuration);
    };
    HttpService.prototype.get = function(url, config) {
      if (config === void 0) {
        config = {};
      }
      config.method = 'GET';
      return this.request(url, config);
    };
    HttpService.prototype.post = function(url, config) {
      if (config === void 0) {
        config = {};
      }
      config.method = 'POST';
      return this.request(url, config);
    };
    HttpService.prototype.delete = function(url, config) {
      if (config === void 0) {
        config = {};
      }
      config.method = 'DELETE';
      return this.request(url, config);
    };
    HttpService = tslib_1.__decorate([context_1.injectable()], HttpService);
    return HttpService;
  }());
  exports.HttpService = HttpService;
});

})();
(function() {
var define = $__System.amdDefine;
define("2e", ["require", "exports", "4", "2d", "28"], function(require, exports, tslib_1, http_batch_1, http_service_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  tslib_1.__exportStar(http_batch_1, exports);
  tslib_1.__exportStar(http_service_1, exports);
});

})();
$__System.registerDynamic("2f", [], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var BindingCount;
    (function (BindingCount) {
        BindingCount[BindingCount["NoBindingsAvailable"] = 0] = "NoBindingsAvailable";
        BindingCount[BindingCount["OnlyOneBindingAvailable"] = 1] = "OnlyOneBindingAvailable";
        BindingCount[BindingCount["MultipleBindingsAvailable"] = 2] = "MultipleBindingsAvailable";
    })(BindingCount || (BindingCount = {}));
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = BindingCount;
});
$__System.registerDynamic("30", ["31", "32", "33"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var binding_scope_1 = $__require("31");
    var binding_type_1 = $__require("32");
    var guid_1 = $__require("33");
    var Binding = function () {
        function Binding(serviceIdentifier) {
            this.guid = guid_1.default();
            this.activated = false;
            this.serviceIdentifier = serviceIdentifier;
            this.scope = binding_scope_1.default.Transient;
            this.type = binding_type_1.default.Invalid;
            this.constraint = function (request) {
                return true;
            };
            this.implementationType = null;
            this.cache = null;
            this.factory = null;
            this.provider = null;
            this.onActivation = null;
        }
        Binding.prototype.clone = function () {
            var clone = new Binding(this.serviceIdentifier);
            clone.activated = false;
            clone.implementationType = this.implementationType;
            clone.dynamicValue = this.dynamicValue;
            clone.scope = this.scope;
            clone.type = this.type;
            clone.factory = this.factory;
            clone.provider = this.provider;
            clone.constraint = this.constraint;
            clone.onActivation = this.onActivation;
            clone.cache = this.cache;
            return clone;
        };
        return Binding;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Binding;
});
$__System.registerDynamic("34", ["33"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var guid_1 = $__require("33");
    var KeyValuePair = function () {
        function KeyValuePair(serviceIdentifier, value) {
            this.serviceIdentifier = serviceIdentifier;
            this.value = new Array();
            this.value.push(value);
            this.guid = guid_1.default();
        }
        return KeyValuePair;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = KeyValuePair;
});
$__System.registerDynamic("35", ["34", "36"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var key_value_pair_1 = $__require("34");
    var ERROR_MSGS = $__require("36");
    var Lookup = function () {
        function Lookup() {
            this._dictionary = [];
        }
        Lookup.prototype.add = function (serviceIdentifier, value) {
            if (serviceIdentifier === null || serviceIdentifier === undefined) {
                throw new Error(ERROR_MSGS.NULL_ARGUMENT);
            }
            ;
            if (value === null || value === undefined) {
                throw new Error(ERROR_MSGS.NULL_ARGUMENT);
            }
            ;
            var index = this.getIndexByKey(serviceIdentifier);
            if (index !== -1) {
                this._dictionary[index].value.push(value);
            } else {
                this._dictionary.push(new key_value_pair_1.default(serviceIdentifier, value));
            }
        };
        Lookup.prototype.get = function (serviceIdentifier) {
            if (serviceIdentifier === null || serviceIdentifier === undefined) {
                throw new Error(ERROR_MSGS.NULL_ARGUMENT);
            }
            var index = this.getIndexByKey(serviceIdentifier);
            if (index !== -1) {
                return this._dictionary[index].value;
            } else {
                throw new Error(ERROR_MSGS.KEY_NOT_FOUND);
            }
        };
        Lookup.prototype.remove = function (serviceIdentifier) {
            if (serviceIdentifier === null || serviceIdentifier === undefined) {
                throw new Error(ERROR_MSGS.NULL_ARGUMENT);
            }
            var index = this.getIndexByKey(serviceIdentifier);
            if (index !== -1) {
                this._dictionary.splice(index, 1);
            } else {
                throw new Error(ERROR_MSGS.KEY_NOT_FOUND);
            }
        };
        Lookup.prototype.removeByModuleId = function (moduleId) {
            this._dictionary.forEach(function (keyValuePair) {
                keyValuePair.value = keyValuePair.value.filter(function (binding) {
                    return binding.moduleId !== moduleId;
                });
            });
            this._dictionary = this._dictionary.filter(function (keyValuePair) {
                return keyValuePair.value.length > 0;
            });
        };
        Lookup.prototype.hasKey = function (serviceIdentifier) {
            if (serviceIdentifier === null || serviceIdentifier === undefined) {
                throw new Error(ERROR_MSGS.NULL_ARGUMENT);
            }
            var index = this.getIndexByKey(serviceIdentifier);
            if (index !== -1) {
                return true;
            } else {
                return false;
            }
        };
        Lookup.prototype.clone = function () {
            var l = new Lookup();
            for (var _i = 0, _a = this._dictionary; _i < _a.length; _i++) {
                var entry = _a[_i];
                for (var _b = 0, _c = entry.value; _b < _c.length; _b++) {
                    var binding = _c[_b];
                    l.add(entry.serviceIdentifier, binding.clone());
                }
            }
            return l;
        };
        Lookup.prototype.getIndexByKey = function (serviceIdentifier) {
            var index = -1;
            for (var i = 0; i < this._dictionary.length; i++) {
                var keyValuePair = this._dictionary[i];
                if (keyValuePair.serviceIdentifier === serviceIdentifier) {
                    index = i;
                }
            }
            return index;
        };
        return Lookup;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Lookup;
});
$__System.registerDynamic("37", [], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var Plan = function () {
        function Plan(parentContext, rootRequest) {
            this.parentContext = parentContext;
            this.rootRequest = rootRequest;
        }
        return Plan;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Plan;
});
$__System.registerDynamic("38", ["33"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var guid_1 = $__require("33");
    var Context = function () {
        function Context(kernel) {
            this.guid = guid_1.default();
            this.kernel = kernel;
        }
        Context.prototype.addPlan = function (plan) {
            this.plan = plan;
        };
        return Context;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Context;
});
$__System.registerDynamic("39", ["37", "38", "3a", "3b", "3c", "36", "32", "3d", "3e"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var plan_1 = $__require("37");
    var context_1 = $__require("38");
    var request_1 = $__require("3a");
    var target_1 = $__require("3b");
    var METADATA_KEY = $__require("3c");
    var ERROR_MSGS = $__require("36");
    var binding_type_1 = $__require("32");
    var utils_1 = $__require("3d");
    var target_type_1 = $__require("3e");
    var Planner = function () {
        function Planner() {}
        Planner.prototype.createContext = function (kernel) {
            return new context_1.default(kernel);
        };
        Planner.prototype.createPlan = function (context, binding, target) {
            var _this = this;
            var rootRequest = new request_1.default(binding.serviceIdentifier, context, null, binding, target);
            var plan = new plan_1.default(context, rootRequest);
            context.addPlan(plan);
            if (binding.type === binding_type_1.default.Instance) {
                var dependencies = this._getDependencies(binding.implementationType);
                dependencies.forEach(function (dependency) {
                    _this._createSubRequest(rootRequest, dependency);
                });
            }
            return plan;
        };
        Planner.prototype.getBindings = function (kernel, serviceIdentifier) {
            var bindings = [];
            var _kernel = kernel;
            var _bindingDictionary = _kernel._bindingDictionary;
            if (_bindingDictionary.hasKey(serviceIdentifier)) {
                bindings = _bindingDictionary.get(serviceIdentifier);
            } else if (_kernel._parentKernel !== undefined) {
                bindings = this.getBindings(_kernel._parentKernel, serviceIdentifier);
            }
            return bindings;
        };
        Planner.prototype.getActiveBindings = function (parentRequest, target) {
            var bindings = this.getBindings(parentRequest.parentContext.kernel, target.serviceIdentifier);
            var activeBindings = [];
            if (bindings.length > 1 && target.isArray() === false) {
                activeBindings = bindings.filter(function (binding) {
                    var request = new request_1.default(binding.serviceIdentifier, parentRequest.parentContext, parentRequest, binding, target);
                    return binding.constraint(request);
                });
            } else {
                activeBindings = bindings;
            }
            return activeBindings;
        };
        Planner.prototype._createSubRequest = function (parentRequest, target) {
            try {
                var activeBindings = this.getActiveBindings(parentRequest, target);
                if (activeBindings.length === 0) {
                    var serviceIdentifier = parentRequest.parentContext.kernel.getServiceIdentifierAsString(target.serviceIdentifier);
                    throw new Error(ERROR_MSGS.NOT_REGISTERED + " " + serviceIdentifier);
                } else if (activeBindings.length > 1 && target.isArray() === false) {
                    var serviceIdentifier = parentRequest.parentContext.kernel.getServiceIdentifierAsString(target.serviceIdentifier);
                    throw new Error(ERROR_MSGS.AMBIGUOUS_MATCH + " " + serviceIdentifier);
                } else {
                    this._createChildRequest(parentRequest, target, activeBindings);
                }
            } catch (error) {
                if (error instanceof RangeError) {
                    this._throwWhenCircularDependenciesFound(parentRequest.parentContext.plan.rootRequest);
                } else {
                    throw new Error(error.message);
                }
            }
        };
        Planner.prototype._createChildRequest = function (parentRequest, target, bindings) {
            var _this = this;
            var childRequest = parentRequest.addChildRequest(target.serviceIdentifier, bindings, target);
            var subChildRequest = childRequest;
            bindings.forEach(function (binding) {
                if (target.isArray()) {
                    subChildRequest = childRequest.addChildRequest(binding.serviceIdentifier, binding, target);
                }
                if (binding.type === binding_type_1.default.Instance) {
                    var subDependencies = _this._getDependencies(binding.implementationType);
                    subDependencies.forEach(function (d, index) {
                        _this._createSubRequest(subChildRequest, d);
                    });
                }
            });
        };
        Planner.prototype._throwWhenCircularDependenciesFound = function (request, previousServiceIdentifiers) {
            var _this = this;
            if (previousServiceIdentifiers === void 0) {
                previousServiceIdentifiers = [];
            }
            var parentServiceIdentifier = request.parentContext.kernel.getServiceIdentifierAsString(request.serviceIdentifier);
            previousServiceIdentifiers.push(parentServiceIdentifier);
            request.childRequests.forEach(function (childRequest) {
                var childServiceIdentifier = request.parentContext.kernel.getServiceIdentifierAsString(childRequest.serviceIdentifier);
                if (previousServiceIdentifiers.indexOf(childServiceIdentifier) === -1) {
                    if (childRequest.childRequests.length > 0) {
                        _this._throwWhenCircularDependenciesFound(childRequest, previousServiceIdentifiers);
                    } else {
                        previousServiceIdentifiers.push(childServiceIdentifier);
                    }
                } else {
                    previousServiceIdentifiers.push(childServiceIdentifier);
                    var services = previousServiceIdentifiers.reduce(function (prev, curr) {
                        return prev !== "" ? prev + " -> " + curr : "" + curr;
                    }, "");
                    throw new Error(ERROR_MSGS.CIRCULAR_DEPENDENCY + " " + services);
                }
            });
        };
        Planner.prototype._formatTargetMetadata = function (targetMetadata) {
            var targetMetadataMap = {};
            targetMetadata.forEach(function (m) {
                targetMetadataMap[m.key.toString()] = m.value;
            });
            return {
                inject: targetMetadataMap[METADATA_KEY.INJECT_TAG],
                multiInject: targetMetadataMap[METADATA_KEY.MULTI_INJECT_TAG],
                targetName: targetMetadataMap[METADATA_KEY.NAME_TAG],
                unmanaged: targetMetadataMap[METADATA_KEY.UNMANAGED_TAG]
            };
        };
        Planner.prototype._getTargets = function (func, isBaseClass) {
            var constructorName = utils_1.getFunctionName(func);
            var serviceIdentifiers = Reflect.getMetadata(METADATA_KEY.PARAM_TYPES, func);
            if (serviceIdentifiers === undefined) {
                var msg = ERROR_MSGS.MISSING_INJECTABLE_ANNOTATION + " " + constructorName + ".";
                throw new Error(msg);
            }
            var constructorArgsMetadata = Reflect.getMetadata(METADATA_KEY.TAGGED, func) || [];
            var targets = this._constructorArgsTargets(isBaseClass, constructorName, serviceIdentifiers, constructorArgsMetadata, func.length).concat(this._getClassPropsTargets(func));
            return targets;
        };
        Planner.prototype._constructorArgsTargets = function (isBaseClass, constructorName, serviceIdentifiers, constructorArgsMetadata, constructorLength) {
            var targets = [];
            for (var i = 0; i < constructorLength; i++) {
                var targetMetadata = constructorArgsMetadata[i.toString()] || [];
                var metadata = this._formatTargetMetadata(targetMetadata);
                var serviceIndentifier = serviceIdentifiers[i];
                serviceIndentifier = metadata.inject || metadata.multiInject ? metadata.inject || metadata.multiInject : serviceIndentifier;
                var isUnknownType = serviceIndentifier === Object || serviceIndentifier === Function || serviceIndentifier === undefined;
                if (isBaseClass === false && isUnknownType) {
                    var msg = ERROR_MSGS.MISSING_INJECT_ANNOTATION + " argument " + i + " in class " + constructorName + ".";
                    throw new Error(msg);
                }
                var target = new target_1.default(target_type_1.default.ConstructorArgument, metadata.targetName, serviceIndentifier);
                target.metadata = targetMetadata;
                targets.push(target);
            }
            return targets;
        };
        Planner.prototype._getClassPropsTargets = function (func) {
            var classPropsMetadata = Reflect.getMetadata(METADATA_KEY.TAGGED_PROP, func) || [];
            var targets = [];
            var keys = Object.keys(classPropsMetadata);
            for (var i = 0; i < keys.length; i++) {
                var key = keys[i];
                var targetMetadata = classPropsMetadata[key];
                var metadata = this._formatTargetMetadata(classPropsMetadata[key]);
                var targetName = metadata.targetName || key;
                var serviceIndentifier = metadata.inject || metadata.multiInject;
                var target = new target_1.default(target_type_1.default.ClassProperty, targetName, serviceIndentifier);
                target.metadata = targetMetadata;
                targets.push(target);
            }
            var baseConstructor = Object.getPrototypeOf(func.prototype).constructor;
            if (baseConstructor !== Object) {
                var baseTargets = this._getClassPropsTargets(baseConstructor);
                targets = targets.concat(baseTargets);
            }
            return targets;
        };
        Planner.prototype._getDependencies = function (func) {
            var constructorName = utils_1.getFunctionName(func);
            var targets = this._getTargets(func, false);
            var baseClassDepencencyCount = this._baseClassDepencencyCount(func);
            if (targets.length < baseClassDepencencyCount) {
                var error = ERROR_MSGS.ARGUMENTS_LENGTH_MISMATCH_1 + constructorName + ERROR_MSGS.ARGUMENTS_LENGTH_MISMATCH_2;
                throw new Error(error);
            }
            return targets;
        };
        Planner.prototype._baseClassDepencencyCount = function (func) {
            var baseConstructor = Object.getPrototypeOf(func.prototype).constructor;
            if (baseConstructor !== Object) {
                var targets = this._getTargets(baseConstructor, true);
                var metadata = targets.map(function (t) {
                    return t.metadata.filter(function (m) {
                        return m.key === METADATA_KEY.UNMANAGED_TAG;
                    });
                });
                var unmanagedCount = [].concat.apply([], metadata).length;
                var dependencyCount = targets.length - unmanagedCount;
                if (dependencyCount > 0) {
                    return dependencyCount;
                } else {
                    return this._baseClassDepencencyCount(baseConstructor);
                }
            } else {
                return 0;
            }
        };
        return Planner;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Planner;
});
$__System.registerDynamic("3f", ["31", "32", "3e", "36"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var binding_scope_1 = $__require("31");
    var binding_type_1 = $__require("32");
    var target_type_1 = $__require("3e");
    var ERROR_MSGS = $__require("36");
    var Resolver = function () {
        function Resolver() {}
        Resolver.prototype.resolve = function (context) {
            var rootRequest = context.plan.rootRequest;
            return this._resolve(rootRequest);
        };
        Resolver.prototype._resolve = function (request) {
            var _this = this;
            var bindings = request.bindings;
            var childRequests = request.childRequests;
            if (request.target && request.target.isArray() && (!request.parentRequest.target || !request.parentRequest.target.matchesArray(request.target.serviceIdentifier))) {
                return childRequests.map(function (childRequest) {
                    return _this._resolve(childRequest);
                });
            } else {
                var result = null;
                var binding = bindings[0];
                var isSingleton = binding.scope === binding_scope_1.default.Singleton;
                if (isSingleton && binding.activated === true) {
                    return binding.cache;
                }
                switch (binding.type) {
                    case binding_type_1.default.ConstantValue:
                        result = binding.cache;
                        break;
                    case binding_type_1.default.DynamicValue:
                        result = binding.dynamicValue(request.parentContext);
                        break;
                    case binding_type_1.default.Constructor:
                        result = binding.implementationType;
                        break;
                    case binding_type_1.default.Factory:
                        result = binding.factory(request.parentContext);
                        break;
                    case binding_type_1.default.Function:
                        result = binding.cache;
                        break;
                    case binding_type_1.default.Provider:
                        result = binding.provider(request.parentContext);
                        break;
                    case binding_type_1.default.Instance:
                        var constr = binding.implementationType;
                        if (childRequests.length > 0) {
                            var constructorInjectionsRequests = childRequests.filter(function (childRequest) {
                                return childRequest.target.type === target_type_1.default.ConstructorArgument;
                            });
                            var constructorInjections = constructorInjectionsRequests.map(function (childRequest) {
                                return _this._resolve(childRequest);
                            });
                            result = this._createInstance(constr, constructorInjections);
                            result = this._injectProperties(result, childRequests);
                        } else {
                            result = new constr();
                        }
                        break;
                    case binding_type_1.default.Invalid:
                    default:
                        var serviceIdentifier = request.parentContext.kernel.getServiceIdentifierAsString(request.serviceIdentifier);
                        throw new Error(ERROR_MSGS.INVALID_BINDING_TYPE + " " + serviceIdentifier);
                }
                if (typeof binding.onActivation === "function") {
                    result = binding.onActivation(request.parentContext, result);
                }
                if (isSingleton) {
                    binding.cache = result;
                    binding.activated = true;
                }
                return result;
            }
        };
        Resolver.prototype._injectProperties = function (instance, childRequests) {
            var _this = this;
            var propertyInjectionsRequests = childRequests.filter(function (childRequest) {
                return childRequest.target.type === target_type_1.default.ClassProperty;
            });
            var propertyInjections = propertyInjectionsRequests.map(function (childRequest) {
                return _this._resolve(childRequest);
            });
            propertyInjectionsRequests.forEach(function (r, index) {
                var injection = propertyInjections[index];
                instance[r.target.name.value()] = injection;
            });
            return instance;
        };
        Resolver.prototype._createInstance = function (Func, injections) {
            return new (Func.bind.apply(Func, [void 0].concat(injections)))();
        };
        return Resolver;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Resolver;
});
$__System.registerDynamic("31", [], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var BindingScope;
    (function (BindingScope) {
        BindingScope[BindingScope["Transient"] = 0] = "Transient";
        BindingScope[BindingScope["Singleton"] = 1] = "Singleton";
    })(BindingScope || (BindingScope = {}));
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = BindingScope;
});
$__System.registerDynamic("40", ["31", "41"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var binding_scope_1 = $__require("31");
    var binding_when_on_syntax_1 = $__require("41");
    var BindingInSyntax = function () {
        function BindingInSyntax(binding) {
            this._binding = binding;
        }
        BindingInSyntax.prototype.inSingletonScope = function () {
            this._binding.scope = binding_scope_1.default.Singleton;
            return new binding_when_on_syntax_1.default(this._binding);
        };
        BindingInSyntax.prototype.inTransientScope = function () {
            this._binding.scope = binding_scope_1.default.Transient;
            return new binding_when_on_syntax_1.default(this._binding);
        };
        return BindingInSyntax;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = BindingInSyntax;
});
$__System.registerDynamic("42", ["40", "43", "44"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var binding_in_syntax_1 = $__require("40");
    var binding_when_syntax_1 = $__require("43");
    var binding_on_syntax_1 = $__require("44");
    var BindingInWhenOnSyntax = function () {
        function BindingInWhenOnSyntax(binding) {
            this._binding = binding;
            this._bindingWhenSyntax = new binding_when_syntax_1.default(this._binding);
            this._bindingOnSyntax = new binding_on_syntax_1.default(this._binding);
            this._bindingInSyntax = new binding_in_syntax_1.default(binding);
        }
        BindingInWhenOnSyntax.prototype.inSingletonScope = function () {
            return this._bindingInSyntax.inSingletonScope();
        };
        BindingInWhenOnSyntax.prototype.inTransientScope = function () {
            return this._bindingInSyntax.inTransientScope();
        };
        BindingInWhenOnSyntax.prototype.when = function (constraint) {
            return this._bindingWhenSyntax.when(constraint);
        };
        BindingInWhenOnSyntax.prototype.whenTargetNamed = function (name) {
            return this._bindingWhenSyntax.whenTargetNamed(name);
        };
        BindingInWhenOnSyntax.prototype.whenTargetTagged = function (tag, value) {
            return this._bindingWhenSyntax.whenTargetTagged(tag, value);
        };
        BindingInWhenOnSyntax.prototype.whenInjectedInto = function (parent) {
            return this._bindingWhenSyntax.whenInjectedInto(parent);
        };
        BindingInWhenOnSyntax.prototype.whenParentNamed = function (name) {
            return this._bindingWhenSyntax.whenParentNamed(name);
        };
        BindingInWhenOnSyntax.prototype.whenParentTagged = function (tag, value) {
            return this._bindingWhenSyntax.whenParentTagged(tag, value);
        };
        BindingInWhenOnSyntax.prototype.whenAnyAncestorIs = function (ancestor) {
            return this._bindingWhenSyntax.whenAnyAncestorIs(ancestor);
        };
        BindingInWhenOnSyntax.prototype.whenNoAncestorIs = function (ancestor) {
            return this._bindingWhenSyntax.whenNoAncestorIs(ancestor);
        };
        BindingInWhenOnSyntax.prototype.whenAnyAncestorNamed = function (name) {
            return this._bindingWhenSyntax.whenAnyAncestorNamed(name);
        };
        BindingInWhenOnSyntax.prototype.whenAnyAncestorTagged = function (tag, value) {
            return this._bindingWhenSyntax.whenAnyAncestorTagged(tag, value);
        };
        BindingInWhenOnSyntax.prototype.whenNoAncestorNamed = function (name) {
            return this._bindingWhenSyntax.whenNoAncestorNamed(name);
        };
        BindingInWhenOnSyntax.prototype.whenNoAncestorTagged = function (tag, value) {
            return this._bindingWhenSyntax.whenNoAncestorTagged(tag, value);
        };
        BindingInWhenOnSyntax.prototype.whenAnyAncestorMatches = function (constraint) {
            return this._bindingWhenSyntax.whenAnyAncestorMatches(constraint);
        };
        BindingInWhenOnSyntax.prototype.whenNoAncestorMatches = function (constraint) {
            return this._bindingWhenSyntax.whenNoAncestorMatches(constraint);
        };
        BindingInWhenOnSyntax.prototype.onActivation = function (handler) {
            return this._bindingOnSyntax.onActivation(handler);
        };
        return BindingInWhenOnSyntax;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = BindingInWhenOnSyntax;
});
$__System.registerDynamic("43", ["44", "45"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var binding_on_syntax_1 = $__require("44");
    var constraint_helpers_1 = $__require("45");
    var BindingWhenSyntax = function () {
        function BindingWhenSyntax(binding) {
            this._binding = binding;
        }
        BindingWhenSyntax.prototype.when = function (constraint) {
            this._binding.constraint = constraint;
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenTargetNamed = function (name) {
            this._binding.constraint = constraint_helpers_1.namedConstraint(name);
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenTargetTagged = function (tag, value) {
            this._binding.constraint = constraint_helpers_1.taggedConstraint(tag)(value);
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenInjectedInto = function (parent) {
            this._binding.constraint = function (request) {
                return constraint_helpers_1.typeConstraint(parent)(request.parentRequest);
            };
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenParentNamed = function (name) {
            this._binding.constraint = function (request) {
                return constraint_helpers_1.namedConstraint(name)(request.parentRequest);
            };
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenParentTagged = function (tag, value) {
            this._binding.constraint = function (request) {
                return constraint_helpers_1.taggedConstraint(tag)(value)(request.parentRequest);
            };
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenAnyAncestorIs = function (ancestor) {
            this._binding.constraint = function (request) {
                return constraint_helpers_1.traverseAncerstors(request, constraint_helpers_1.typeConstraint(ancestor));
            };
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenNoAncestorIs = function (ancestor) {
            this._binding.constraint = function (request) {
                return !constraint_helpers_1.traverseAncerstors(request, constraint_helpers_1.typeConstraint(ancestor));
            };
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenAnyAncestorNamed = function (name) {
            this._binding.constraint = function (request) {
                return constraint_helpers_1.traverseAncerstors(request, constraint_helpers_1.namedConstraint(name));
            };
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenNoAncestorNamed = function (name) {
            this._binding.constraint = function (request) {
                return !constraint_helpers_1.traverseAncerstors(request, constraint_helpers_1.namedConstraint(name));
            };
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenAnyAncestorTagged = function (tag, value) {
            this._binding.constraint = function (request) {
                return constraint_helpers_1.traverseAncerstors(request, constraint_helpers_1.taggedConstraint(tag)(value));
            };
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenNoAncestorTagged = function (tag, value) {
            this._binding.constraint = function (request) {
                return !constraint_helpers_1.traverseAncerstors(request, constraint_helpers_1.taggedConstraint(tag)(value));
            };
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenAnyAncestorMatches = function (constraint) {
            this._binding.constraint = function (request) {
                return constraint_helpers_1.traverseAncerstors(request, constraint);
            };
            return new binding_on_syntax_1.default(this._binding);
        };
        BindingWhenSyntax.prototype.whenNoAncestorMatches = function (constraint) {
            this._binding.constraint = function (request) {
                return !constraint_helpers_1.traverseAncerstors(request, constraint);
            };
            return new binding_on_syntax_1.default(this._binding);
        };
        return BindingWhenSyntax;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = BindingWhenSyntax;
});
$__System.registerDynamic("44", ["43"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var binding_when_syntax_1 = $__require("43");
    var BindingOnSyntax = function () {
        function BindingOnSyntax(binding) {
            this._binding = binding;
        }
        BindingOnSyntax.prototype.onActivation = function (handler) {
            this._binding.onActivation = handler;
            return new binding_when_syntax_1.default(this._binding);
        };
        return BindingOnSyntax;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = BindingOnSyntax;
});
$__System.registerDynamic("41", ["43", "44"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var binding_when_syntax_1 = $__require("43");
    var binding_on_syntax_1 = $__require("44");
    var BindingWhenOnSyntax = function () {
        function BindingWhenOnSyntax(binding) {
            this._binding = binding;
            this._bindingWhenSyntax = new binding_when_syntax_1.default(this._binding);
            this._bindingOnSyntax = new binding_on_syntax_1.default(this._binding);
        }
        BindingWhenOnSyntax.prototype.when = function (constraint) {
            return this._bindingWhenSyntax.when(constraint);
        };
        BindingWhenOnSyntax.prototype.whenTargetNamed = function (name) {
            return this._bindingWhenSyntax.whenTargetNamed(name);
        };
        BindingWhenOnSyntax.prototype.whenTargetTagged = function (tag, value) {
            return this._bindingWhenSyntax.whenTargetTagged(tag, value);
        };
        BindingWhenOnSyntax.prototype.whenInjectedInto = function (parent) {
            return this._bindingWhenSyntax.whenInjectedInto(parent);
        };
        BindingWhenOnSyntax.prototype.whenParentNamed = function (name) {
            return this._bindingWhenSyntax.whenParentNamed(name);
        };
        BindingWhenOnSyntax.prototype.whenParentTagged = function (tag, value) {
            return this._bindingWhenSyntax.whenParentTagged(tag, value);
        };
        BindingWhenOnSyntax.prototype.whenAnyAncestorIs = function (ancestor) {
            return this._bindingWhenSyntax.whenAnyAncestorIs(ancestor);
        };
        BindingWhenOnSyntax.prototype.whenNoAncestorIs = function (ancestor) {
            return this._bindingWhenSyntax.whenNoAncestorIs(ancestor);
        };
        BindingWhenOnSyntax.prototype.whenAnyAncestorNamed = function (name) {
            return this._bindingWhenSyntax.whenAnyAncestorNamed(name);
        };
        BindingWhenOnSyntax.prototype.whenAnyAncestorTagged = function (tag, value) {
            return this._bindingWhenSyntax.whenAnyAncestorTagged(tag, value);
        };
        BindingWhenOnSyntax.prototype.whenNoAncestorNamed = function (name) {
            return this._bindingWhenSyntax.whenNoAncestorNamed(name);
        };
        BindingWhenOnSyntax.prototype.whenNoAncestorTagged = function (tag, value) {
            return this._bindingWhenSyntax.whenNoAncestorTagged(tag, value);
        };
        BindingWhenOnSyntax.prototype.whenAnyAncestorMatches = function (constraint) {
            return this._bindingWhenSyntax.whenAnyAncestorMatches(constraint);
        };
        BindingWhenOnSyntax.prototype.whenNoAncestorMatches = function (constraint) {
            return this._bindingWhenSyntax.whenNoAncestorMatches(constraint);
        };
        BindingWhenOnSyntax.prototype.onActivation = function (handler) {
            return this._bindingOnSyntax.onActivation(handler);
        };
        return BindingWhenOnSyntax;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = BindingWhenOnSyntax;
});
$__System.registerDynamic("32", [], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var BindingType;
    (function (BindingType) {
        BindingType[BindingType["Invalid"] = 0] = "Invalid";
        BindingType[BindingType["Instance"] = 1] = "Instance";
        BindingType[BindingType["ConstantValue"] = 2] = "ConstantValue";
        BindingType[BindingType["DynamicValue"] = 3] = "DynamicValue";
        BindingType[BindingType["Constructor"] = 4] = "Constructor";
        BindingType[BindingType["Factory"] = 5] = "Factory";
        BindingType[BindingType["Function"] = 6] = "Function";
        BindingType[BindingType["Provider"] = 7] = "Provider";
    })(BindingType || (BindingType = {}));
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = BindingType;
});
$__System.registerDynamic("46", ["42", "41", "32", "36"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var binding_in_when_on_syntax_1 = $__require("42");
    var binding_when_on_syntax_1 = $__require("41");
    var binding_type_1 = $__require("32");
    var ERROR_MSGS = $__require("36");
    var BindingToSyntax = function () {
        function BindingToSyntax(binding) {
            this._binding = binding;
        }
        BindingToSyntax.prototype.to = function (constructor) {
            this._binding.type = binding_type_1.default.Instance;
            this._binding.implementationType = constructor;
            return new binding_in_when_on_syntax_1.default(this._binding);
        };
        BindingToSyntax.prototype.toSelf = function () {
            return this.to(this._binding.serviceIdentifier);
        };
        BindingToSyntax.prototype.toConstantValue = function (value) {
            this._binding.type = binding_type_1.default.ConstantValue;
            this._binding.cache = value;
            this._binding.dynamicValue = null;
            this._binding.implementationType = null;
            return new binding_when_on_syntax_1.default(this._binding);
        };
        BindingToSyntax.prototype.toDynamicValue = function (func) {
            this._binding.type = binding_type_1.default.DynamicValue;
            this._binding.cache = null;
            this._binding.dynamicValue = func;
            this._binding.implementationType = null;
            return new binding_in_when_on_syntax_1.default(this._binding);
        };
        BindingToSyntax.prototype.toConstructor = function (constructor) {
            this._binding.type = binding_type_1.default.Constructor;
            this._binding.implementationType = constructor;
            return new binding_when_on_syntax_1.default(this._binding);
        };
        BindingToSyntax.prototype.toFactory = function (factory) {
            this._binding.type = binding_type_1.default.Factory;
            this._binding.factory = factory;
            return new binding_when_on_syntax_1.default(this._binding);
        };
        BindingToSyntax.prototype.toFunction = function (func) {
            if (typeof func !== "function") {
                throw new Error(ERROR_MSGS.INVALID_FUNCTION_BINDING);
            }
            ;
            var bindingWhenOnSyntax = this.toConstantValue(func);
            this._binding.type = binding_type_1.default.Function;
            return bindingWhenOnSyntax;
        };
        BindingToSyntax.prototype.toAutoFactory = function (serviceIdentifier) {
            this._binding.type = binding_type_1.default.Factory;
            this._binding.factory = function (context) {
                return function () {
                    return context.kernel.get(serviceIdentifier);
                };
            };
            return new binding_when_on_syntax_1.default(this._binding);
        };
        BindingToSyntax.prototype.toProvider = function (provider) {
            this._binding.type = binding_type_1.default.Provider;
            this._binding.provider = provider;
            return new binding_when_on_syntax_1.default(this._binding);
        };
        return BindingToSyntax;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = BindingToSyntax;
});
$__System.registerDynamic("47", [], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var QueryableString = function () {
        function QueryableString(str) {
            this.str = str;
        }
        QueryableString.prototype.startsWith = function (searchString) {
            return this.str.indexOf(searchString) === 0;
        };
        QueryableString.prototype.endsWith = function (searchString) {
            var reverseString = "";
            var reverseSearchString = searchString.split("").reverse().join("");
            reverseString = this.str.split("").reverse().join("");
            return this.startsWith.call({ str: reverseString }, reverseSearchString);
        };
        QueryableString.prototype.contains = function (searchString) {
            return this.str.indexOf(searchString) !== -1;
        };
        QueryableString.prototype.equals = function (compareString) {
            return this.str === compareString;
        };
        QueryableString.prototype.value = function () {
            return this.str;
        };
        return QueryableString;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = QueryableString;
});
$__System.registerDynamic("3b", ["48", "47", "3c", "33"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var metadata_1 = $__require("48");
    var queryable_string_1 = $__require("47");
    var METADATA_KEY = $__require("3c");
    var guid_1 = $__require("33");
    var Target = function () {
        function Target(type, name, serviceIdentifier, namedOrTagged) {
            this.guid = guid_1.default();
            this.type = type;
            this.serviceIdentifier = serviceIdentifier;
            this.name = new queryable_string_1.default(name || "");
            this.metadata = new Array();
            var metadataItem = null;
            if (typeof namedOrTagged === "string") {
                metadataItem = new metadata_1.default(METADATA_KEY.NAMED_TAG, namedOrTagged);
            } else if (namedOrTagged instanceof metadata_1.default) {
                metadataItem = namedOrTagged;
            }
            if (metadataItem !== null) {
                this.metadata.push(metadataItem);
            }
        }
        Target.prototype.hasTag = function (key) {
            for (var i = 0; i < this.metadata.length; i++) {
                var m = this.metadata[i];
                if (m.key === key) {
                    return true;
                }
            }
            return false;
        };
        Target.prototype.isArray = function () {
            return this.hasTag(METADATA_KEY.MULTI_INJECT_TAG);
        };
        Target.prototype.matchesArray = function (name) {
            return this.matchesTag(METADATA_KEY.MULTI_INJECT_TAG)(name);
        };
        Target.prototype.isNamed = function () {
            return this.hasTag(METADATA_KEY.NAMED_TAG);
        };
        Target.prototype.isTagged = function () {
            if (this.metadata.length > 1) {
                return true;
            } else if (this.metadata.length === 1) {
                return !this.hasTag(METADATA_KEY.NAMED_TAG);
            } else {
                return false;
            }
        };
        Target.prototype.matchesNamedTag = function (name) {
            return this.matchesTag(METADATA_KEY.NAMED_TAG)(name);
        };
        Target.prototype.matchesTag = function (key) {
            var _this = this;
            return function (value) {
                for (var i = 0; i < _this.metadata.length; i++) {
                    var m = _this.metadata[i];
                    if (m.key === key && m.value === value) {
                        return true;
                    }
                }
                return false;
            };
        };
        return Target;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Target;
});
$__System.registerDynamic("3e", [], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var TargetType;
    (function (TargetType) {
        TargetType[TargetType["ConstructorArgument"] = 0] = "ConstructorArgument";
        TargetType[TargetType["ClassProperty"] = 1] = "ClassProperty";
    })(TargetType || (TargetType = {}));
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = TargetType;
});
$__System.registerDynamic("3a", ["33"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var guid_1 = $__require("33");
    var Request = function () {
        function Request(serviceIdentifier, parentContext, parentRequest, bindings, target) {
            if (target === void 0) {
                target = null;
            }
            this.guid = guid_1.default();
            this.serviceIdentifier = serviceIdentifier;
            this.parentContext = parentContext;
            this.parentRequest = parentRequest;
            this.target = target;
            this.childRequests = [];
            this.bindings = Array.isArray(bindings) ? bindings : bindings ? [bindings] : [];
        }
        Request.prototype.addChildRequest = function (serviceIdentifier, bindings, target) {
            var child = new Request(serviceIdentifier, this.parentContext, this, bindings, target);
            this.childRequests.push(child);
            return child;
        };
        return Request;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Request;
});
$__System.registerDynamic("49", [], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var KernelSnapshot = function () {
        function KernelSnapshot() {}
        KernelSnapshot.of = function (bindings, middleware) {
            var snapshot = new KernelSnapshot();
            snapshot.bindings = bindings;
            snapshot.middleware = middleware;
            return snapshot;
        };
        return KernelSnapshot;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = KernelSnapshot;
});
$__System.registerDynamic("3d", [], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    function getFunctionName(v) {
        if (v.name) {
            return v.name;
        } else {
            var name_1 = v.toString();
            var match = name_1.match(/^function\s*([^\s(]+)/);
            return match ? match[1] : "Anonymous function: " + name_1;
        }
    }
    exports.getFunctionName = getFunctionName;
});
$__System.registerDynamic("4a", ["2f", "30", "35", "39", "3f", "36", "3c", "46", "48", "3b", "3e", "3a", "49", "33", "3d"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var binding_count_1 = $__require("2f");
    var binding_1 = $__require("30");
    var lookup_1 = $__require("35");
    var planner_1 = $__require("39");
    var resolver_1 = $__require("3f");
    var ERROR_MSGS = $__require("36");
    var METADATA_KEY = $__require("3c");
    var binding_to_syntax_1 = $__require("46");
    var metadata_1 = $__require("48");
    var target_1 = $__require("3b");
    var target_type_1 = $__require("3e");
    var request_1 = $__require("3a");
    var kernel_snapshot_1 = $__require("49");
    var guid_1 = $__require("33");
    var utils_1 = $__require("3d");
    var Kernel = function () {
        function Kernel() {
            this.guid = guid_1.default();
            this._planner = new planner_1.default();
            this._resolver = new resolver_1.default();
            this._bindingDictionary = new lookup_1.default();
            this._middleware = null;
            this._snapshots = [];
        }
        Kernel.prototype.load = function () {
            var _this = this;
            var modules = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                modules[_i - 0] = arguments[_i];
            }
            var getBindFunction = function (moduleId) {
                return function (serviceIdentifier) {
                    var _bind = _this.bind.bind(_this);
                    var bindingToSyntax = _bind(serviceIdentifier);
                    bindingToSyntax._binding.moduleId = moduleId;
                    return bindingToSyntax;
                };
            };
            modules.forEach(function (module) {
                var bindFunction = getBindFunction(module.guid);
                module.registry(bindFunction);
            });
        };
        Kernel.prototype.unload = function () {
            var _this = this;
            var modules = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                modules[_i - 0] = arguments[_i];
            }
            modules.forEach(function (module) {
                _this._bindingDictionary.removeByModuleId(module.guid);
            });
        };
        Kernel.prototype.bind = function (serviceIdentifier) {
            var binding = new binding_1.default(serviceIdentifier);
            this._bindingDictionary.add(serviceIdentifier, binding);
            return new binding_to_syntax_1.default(binding);
        };
        Kernel.prototype.unbind = function (serviceIdentifier) {
            try {
                this._bindingDictionary.remove(serviceIdentifier);
            } catch (e) {
                throw new Error(ERROR_MSGS.CANNOT_UNBIND + " " + this.getServiceIdentifierAsString(serviceIdentifier));
            }
        };
        Kernel.prototype.unbindAll = function () {
            this._bindingDictionary = new lookup_1.default();
        };
        Kernel.prototype.isBound = function (serviceIdentifier) {
            var bindings = this._planner.getBindings(this, serviceIdentifier);
            return bindings.length > 0;
        };
        Kernel.prototype.get = function (serviceIdentifier) {
            return this._get({
                contextInterceptor: function (context) {
                    return context;
                },
                multiInject: false,
                serviceIdentifier: serviceIdentifier,
                target: null
            })[0];
        };
        Kernel.prototype.getNamed = function (serviceIdentifier, named) {
            return this.getTagged(serviceIdentifier, METADATA_KEY.NAMED_TAG, named);
        };
        Kernel.prototype.getTagged = function (serviceIdentifier, key, value) {
            var metadata = new metadata_1.default(key, value);
            var target = new target_1.default(target_type_1.default.ConstructorArgument, null, serviceIdentifier, metadata);
            return this._get({
                contextInterceptor: function (context) {
                    return context;
                },
                multiInject: false,
                serviceIdentifier: serviceIdentifier,
                target: target
            })[0];
        };
        Kernel.prototype.snapshot = function () {
            this._snapshots.push(kernel_snapshot_1.default.of(this._bindingDictionary.clone(), this._middleware));
        };
        Kernel.prototype.restore = function () {
            if (this._snapshots.length === 0) {
                throw new Error(ERROR_MSGS.NO_MORE_SNAPSHOTS_AVAILABLE);
            }
            var snapshot = this._snapshots.pop();
            this._bindingDictionary = snapshot.bindings;
            this._middleware = snapshot.middleware;
        };
        Kernel.prototype.getServiceIdentifierAsString = function (serviceIdentifier) {
            var type = typeof serviceIdentifier;
            if (type === "function") {
                var _serviceIdentifier = serviceIdentifier;
                return _serviceIdentifier.name;
            } else if (type === "symbol") {
                return serviceIdentifier.toString();
            } else {
                var _serviceIdentifier = serviceIdentifier;
                return _serviceIdentifier;
            }
        };
        Kernel.prototype.applyMiddleware = function () {
            var middlewares = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                middlewares[_i - 0] = arguments[_i];
            }
            var previous = this._middleware ? this._middleware : this._planAndResolve.bind(this);
            this._middleware = middlewares.reduce(function (prev, curr) {
                return curr(prev);
            }, previous);
        };
        Kernel.prototype.getAll = function (serviceIdentifier) {
            return this._get({
                contextInterceptor: function (context) {
                    return context;
                },
                multiInject: true,
                serviceIdentifier: serviceIdentifier,
                target: null
            });
        };
        Kernel.prototype.getAllNamed = function (serviceIdentifier, named) {
            return this.getAllTagged(serviceIdentifier, METADATA_KEY.NAMED_TAG, named);
        };
        Kernel.prototype.getAllTagged = function (serviceIdentifier, key, value) {
            var metadata = new metadata_1.default(key, value);
            var target = new target_1.default(null, null, serviceIdentifier, metadata);
            return this._get({
                contextInterceptor: function (context) {
                    return context;
                },
                multiInject: true,
                serviceIdentifier: serviceIdentifier,
                target: target
            });
        };
        Object.defineProperty(Kernel.prototype, "parent", {
            set: function (kernel) {
                this._parentKernel = kernel;
            },
            enumerable: true,
            configurable: true
        });
        Kernel.prototype._get = function (args) {
            var result = null;
            if (this._middleware) {
                result = this._middleware(args);
            } else {
                result = this._planAndResolve(args);
            }
            if (Array.isArray(result) === false) {
                throw new Error(ERROR_MSGS.INVALID_MIDDLEWARE_RETURN);
            }
            return result;
        };
        Kernel.prototype._planAndResolve = function (args) {
            var contexts = this._plan(args.multiInject, args.serviceIdentifier, args.target);
            var results = this._resolve(contexts, args.contextInterceptor);
            return results;
        };
        Kernel.prototype._getActiveBindings = function (multiInject, serviceIdentifier, target) {
            var bindings = this._planner.getBindings(this, serviceIdentifier);
            if (target !== null) {
                var request = new request_1.default(serviceIdentifier, this._planner.createContext(this), null, bindings, target);
                bindings = this._planner.getActiveBindings(request, target);
            }
            switch (bindings.length) {
                case binding_count_1.default.NoBindingsAvailable:
                    var serviceIdentifierString = this.getServiceIdentifierAsString(serviceIdentifier),
                        msg = ERROR_MSGS.NOT_REGISTERED;
                    if (target !== null) {
                        msg = msg + " " + serviceIdentifierString + "\n " + serviceIdentifierString + " - " + target.metadata[0].toString();
                        msg += this._listRegisteredBindingsForServiceIdentifier(serviceIdentifierString);
                    } else {
                        msg = msg + " " + serviceIdentifierString;
                    }
                    throw new Error(msg);
                case binding_count_1.default.OnlyOneBindingAvailable:
                    if (multiInject === false) {
                        return bindings;
                    }
                case binding_count_1.default.MultipleBindingsAvailable:
                default:
                    if (multiInject === false) {
                        var serviceIdentifierString_1 = this.getServiceIdentifierAsString(serviceIdentifier),
                            msg_1 = ERROR_MSGS.AMBIGUOUS_MATCH + " " + serviceIdentifierString_1;
                        msg_1 += this._listRegisteredBindingsForServiceIdentifier(serviceIdentifierString_1);
                        throw new Error(msg_1);
                    } else {
                        return bindings;
                    }
            }
        };
        Kernel.prototype._plan = function (multiInject, serviceIdentifier, target) {
            var _this = this;
            var bindings = this._getActiveBindings(multiInject, serviceIdentifier, target);
            var contexts = bindings.map(function (binding) {
                return _this._createContext(binding, target);
            });
            return contexts;
        };
        Kernel.prototype._createContext = function (binding, target) {
            var context = this._planner.createContext(this);
            this._planner.createPlan(context, binding, target);
            return context;
        };
        Kernel.prototype._resolve = function (contexts, contextInterceptor) {
            var _this = this;
            var results = contexts.map(function (context) {
                return _this._resolver.resolve(contextInterceptor(context));
            });
            return results;
        };
        Kernel.prototype._listRegisteredBindingsForServiceIdentifier = function (serviceIdentifier) {
            var registeredBindingsList = "",
                registeredBindings = this._planner.getBindings(this, serviceIdentifier);
            if (registeredBindings.length !== 0) {
                registeredBindingsList = "\nRegistered bindings:";
                registeredBindings.forEach(function (binding) {
                    var name = "Object";
                    if (binding.implementationType !== null) {
                        name = utils_1.getFunctionName(binding.implementationType);
                    }
                    registeredBindingsList = registeredBindingsList + "\n " + name;
                    if (binding.constraint.metaData) {
                        registeredBindingsList = registeredBindingsList + " - " + binding.constraint.metaData;
                    }
                });
            }
            return registeredBindingsList;
        };
        return Kernel;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Kernel;
});
$__System.registerDynamic("4b", ["33"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var guid_1 = $__require("33");
    var KernelModule = function () {
        function KernelModule(registry) {
            this.guid = guid_1.default();
            this.registry = registry;
        }
        return KernelModule;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = KernelModule;
});
$__System.registerDynamic("4c", ["3c", "36"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var METADATA_KEY = $__require("3c");
    var ERRORS_MSGS = $__require("36");
    function injectable() {
        return function (target) {
            if (Reflect.hasOwnMetadata(METADATA_KEY.PARAM_TYPES, target) === true) {
                throw new Error(ERRORS_MSGS.DUPLICATED_INJECTABLE_DECORATOR);
            }
            var types = Reflect.getMetadata(METADATA_KEY.DESIGN_PARAM_TYPES, target) || [];
            Reflect.defineMetadata(METADATA_KEY.PARAM_TYPES, types, target);
            return target;
        };
    }
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = injectable;
});
$__System.registerDynamic("4d", ["48", "4e"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var metadata_1 = $__require("48");
    var decorator_utils_1 = $__require("4e");
    function tagged(metadataKey, metadataValue) {
        return function (target, targetKey, index) {
            var metadata = new metadata_1.default(metadataKey, metadataValue);
            if (typeof index === "number") {
                return decorator_utils_1.tagParameter(target, targetKey, index, metadata);
            } else {
                return decorator_utils_1.tagProperty(target, targetKey, metadata);
            }
        };
    }
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = tagged;
});
$__System.registerDynamic("4f", ["48", "4e", "3c"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var metadata_1 = $__require("48");
    var decorator_utils_1 = $__require("4e");
    var METADATA_KEY = $__require("3c");
    function named(name) {
        return function (target, targetKey, index) {
            var metadata = new metadata_1.default(METADATA_KEY.NAMED_TAG, name);
            if (typeof index === "number") {
                return decorator_utils_1.tagParameter(target, targetKey, index, metadata);
            } else {
                return decorator_utils_1.tagProperty(target, targetKey, metadata);
            }
        };
    }
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = named;
});
$__System.registerDynamic("50", ["48", "4e", "3c"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var metadata_1 = $__require("48");
    var decorator_utils_1 = $__require("4e");
    var METADATA_KEY = $__require("3c");
    function inject(serviceIdentifier) {
        return function (target, targetKey, index) {
            var metadata = new metadata_1.default(METADATA_KEY.INJECT_TAG, serviceIdentifier);
            if (typeof index === "number") {
                return decorator_utils_1.tagParameter(target, targetKey, index, metadata);
            } else {
                return decorator_utils_1.tagProperty(target, targetKey, metadata);
            }
        };
    }
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = inject;
});
$__System.registerDynamic("51", ["48", "4e", "3c"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var metadata_1 = $__require("48");
    var decorator_utils_1 = $__require("4e");
    var METADATA_KEY = $__require("3c");
    function unmanaged() {
        return function (target, targetKey, index) {
            var metadata = new metadata_1.default(METADATA_KEY.UNMANAGED_TAG, true);
            return decorator_utils_1.tagParameter(target, targetKey, index, metadata);
        };
    }
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = unmanaged;
});
$__System.registerDynamic("52", ["48", "4e", "3c"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var metadata_1 = $__require("48");
    var decorator_utils_1 = $__require("4e");
    var METADATA_KEY = $__require("3c");
    function multiInject(serviceIdentifier) {
        return function (target, targetKey, index) {
            var metadata = new metadata_1.default(METADATA_KEY.MULTI_INJECT_TAG, serviceIdentifier);
            if (typeof index === "number") {
                return decorator_utils_1.tagParameter(target, targetKey, index, metadata);
            } else {
                return decorator_utils_1.tagProperty(target, targetKey, metadata);
            }
        };
    }
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = multiInject;
});
$__System.registerDynamic("53", ["48", "4e", "3c"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var metadata_1 = $__require("48");
    var decorator_utils_1 = $__require("4e");
    var METADATA_KEY = $__require("3c");
    function targetName(name) {
        return function (target, targetKey, index) {
            var metadata = new metadata_1.default(METADATA_KEY.NAME_TAG, name);
            return decorator_utils_1.tagParameter(target, targetKey, index, metadata);
        };
    }
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = targetName;
});
$__System.registerDynamic("33", [], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    function guid() {
        function s4() {
            return Math.floor((1 + Math.random()) * 0x10000).toString(16).substring(1);
        }
        return s4() + s4() + "-" + s4() + "-" + s4() + "-" + s4() + "-" + s4() + s4() + s4();
    }
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = guid;
});
$__System.registerDynamic("36", [], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    exports.DUPLICATED_INJECTABLE_DECORATOR = "Cannot apply @injectable decorator multiple times.";
    exports.DUPLICATED_METADATA = "Metadata key was used more than once in a parameter:";
    exports.NULL_ARGUMENT = "NULL argument";
    exports.KEY_NOT_FOUND = "Key Not Found";
    exports.AMBIGUOUS_MATCH = "Ambiguous match found for serviceIdentifier:";
    exports.CANNOT_UNBIND = "Could not unbind serviceIdentifier:";
    exports.NOT_REGISTERED = "No bindings found for serviceIdentifier:";
    exports.MISSING_INJECTABLE_ANNOTATION = "Missing required @injectable annotation in:";
    exports.MISSING_INJECT_ANNOTATION = "Missing required @inject or @multiInject annotation in:";
    exports.CIRCULAR_DEPENDENCY = "Circular dependency found:";
    exports.NOT_IMPLEMENTED = "Sorry, this feature is not fully implemented yet.";
    exports.INVALID_BINDING_TYPE = "Invalid binding type:";
    exports.NO_MORE_SNAPSHOTS_AVAILABLE = "No snapshot available to restore.";
    exports.INVALID_MIDDLEWARE_RETURN = "Invalid return type in middleware. Return must be an Array!";
    exports.INVALID_FUNCTION_BINDING = "Value provided to function binding must be a function!";
    exports.INVALID_DECORATOR_OPERATION = "The @inject @multiInject @tagged and @named decorators " + "must be applied to the parameters of a class constructor or a class property.";
    exports.ARGUMENTS_LENGTH_MISMATCH_1 = "The number of constructor arguments in the derived class ";
    exports.ARGUMENTS_LENGTH_MISMATCH_2 = " must be >= than the number of constructor arguments of its base class.";
});
$__System.registerDynamic("4e", ["3c", "36"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var METADATA_KEY = $__require("3c");
    var ERROR_MSGS = $__require("36");
    function tagParameter(annotationTarget, propertyName, parameterIndex, metadata) {
        var metadataKey = METADATA_KEY.TAGGED;
        return _tagParameterOrProperty(metadataKey, annotationTarget, propertyName, metadata, parameterIndex);
    }
    exports.tagParameter = tagParameter;
    function tagProperty(annotationTarget, propertyName, metadata) {
        var metadataKey = METADATA_KEY.TAGGED_PROP;
        return _tagParameterOrProperty(metadataKey, annotationTarget.constructor, propertyName, metadata);
    }
    exports.tagProperty = tagProperty;
    function _tagParameterOrProperty(metadataKey, annotationTarget, propertyName, metadata, parameterIndex) {
        var paramsOrPropertiesMetadata = {};
        var isParameterDecorator = typeof parameterIndex === "number";
        var key = parameterIndex !== undefined && isParameterDecorator ? parameterIndex.toString() : propertyName;
        if (isParameterDecorator === true && propertyName !== undefined) {
            throw new Error(ERROR_MSGS.INVALID_DECORATOR_OPERATION);
        }
        if (Reflect.hasOwnMetadata(metadataKey, annotationTarget) === true) {
            paramsOrPropertiesMetadata = Reflect.getMetadata(metadataKey, annotationTarget);
        }
        var paramOrPropertyMetadata = paramsOrPropertiesMetadata[key];
        if (Array.isArray(paramOrPropertyMetadata) !== true) {
            paramOrPropertyMetadata = [];
        } else {
            for (var i = 0; i < paramOrPropertyMetadata.length; i++) {
                var m = paramOrPropertyMetadata[i];
                if (m.key === metadata.key) {
                    throw new Error(ERROR_MSGS.DUPLICATED_METADATA + " " + m.key);
                }
            }
        }
        paramOrPropertyMetadata.push(metadata);
        paramsOrPropertiesMetadata[key] = paramOrPropertyMetadata;
        Reflect.defineMetadata(metadataKey, paramsOrPropertiesMetadata, annotationTarget);
        return annotationTarget;
    }
    function _decorate(decorators, target) {
        Reflect.decorate(decorators, target);
    }
    function _param(paramIndex, decorator) {
        return function (target, key) {
            decorator(target, key, paramIndex);
        };
    }
    function decorate(decorator, target, parameterIndex) {
        if (typeof parameterIndex === "number") {
            _decorate([_param(parameterIndex, decorator)], target);
        } else {
            _decorate([decorator], target);
        }
    }
    exports.decorate = decorate;
});
$__System.registerDynamic("3c", [], true, function ($__require, exports, module) {
  "use strict";

  var global = this || self,
      GLOBAL = global;
  exports.NAMED_TAG = "named";
  exports.NAME_TAG = "name";
  exports.UNMANAGED_TAG = "unmanaged";
  exports.INJECT_TAG = "inject";
  exports.MULTI_INJECT_TAG = "multi_inject";
  exports.TAGGED = "inversify:tagged";
  exports.TAGGED_PROP = "inversify:tagged_props";
  exports.PARAM_TYPES = "inversify:paramtypes";
  exports.DESIGN_PARAM_TYPES = "design:paramtypes";
});
$__System.registerDynamic("48", ["3c"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var METADATA_KEY = $__require("3c");
    var Metadata = function () {
        function Metadata(key, value) {
            this.key = key;
            this.value = value;
        }
        Metadata.prototype.toString = function () {
            if (this.key === METADATA_KEY.NAMED_TAG) {
                return "named: " + this.value + " ";
            } else {
                return "tagged: { key:" + this.key + ", value: " + this.value + " }";
            }
        };
        return Metadata;
    }();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Metadata;
});
$__System.registerDynamic("45", ["3c", "48"], true, function ($__require, exports, module) {
    "use strict";

    var global = this || self,
        GLOBAL = global;
    var METADATA_KEY = $__require("3c");
    var metadata_1 = $__require("48");
    var traverseAncerstors = function (request, constraint) {
        var parent = request.parentRequest;
        if (parent !== null) {
            return constraint(parent) ? true : traverseAncerstors(parent, constraint);
        } else {
            return false;
        }
    };
    exports.traverseAncerstors = traverseAncerstors;
    var taggedConstraint = function (key) {
        return function (value) {
            var constraint = function (request) {
                return request.target.matchesTag(key)(value);
            };
            constraint.metaData = new metadata_1.default(key, value);
            return constraint;
        };
    };
    exports.taggedConstraint = taggedConstraint;
    var namedConstraint = taggedConstraint(METADATA_KEY.NAMED_TAG);
    exports.namedConstraint = namedConstraint;
    var typeConstraint = function (type) {
        return function (request) {
            var binding = request.bindings[0];
            if (typeof type === "string") {
                var serviceIdentifier = binding.serviceIdentifier;
                return serviceIdentifier === type;
            } else {
                var constructor = request.bindings[0].implementationType;
                return type === constructor;
            }
        };
    };
    exports.typeConstraint = typeConstraint;
});
$__System.registerDynamic("54", ["4a", "4b", "4c", "4d", "4f", "50", "51", "52", "53", "33", "4e", "45"], true, function ($__require, exports, module) {
  "use strict";

  var global = this || self,
      GLOBAL = global;
  var kernel_1 = $__require("4a");
  exports.Kernel = kernel_1.default;
  var kernel_module_1 = $__require("4b");
  exports.KernelModule = kernel_module_1.default;
  var injectable_1 = $__require("4c");
  exports.injectable = injectable_1.default;
  var tagged_1 = $__require("4d");
  exports.tagged = tagged_1.default;
  var named_1 = $__require("4f");
  exports.named = named_1.default;
  var inject_1 = $__require("50");
  exports.inject = inject_1.default;
  var unmanaged_1 = $__require("51");
  exports.unmanaged = unmanaged_1.default;
  var multi_inject_1 = $__require("52");
  exports.multiInject = multi_inject_1.default;
  var target_name_1 = $__require("53");
  exports.targetName = target_name_1.default;
  var guid_1 = $__require("33");
  exports.guid = guid_1.default;
  var decorator_utils_1 = $__require("4e");
  exports.decorate = decorator_utils_1.decorate;
  var constraint_helpers_1 = $__require("45");
  exports.traverseAncerstors = constraint_helpers_1.traverseAncerstors;
  exports.taggedConstraint = constraint_helpers_1.taggedConstraint;
  exports.namedConstraint = constraint_helpers_1.namedConstraint;
  exports.typeConstraint = constraint_helpers_1.typeConstraint;
});
(function() {
var define = $__System.amdDefine;
define("5", ["require", "exports", "54", "54"], function(require, exports, inversify_1, inversify_2) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  exports.injectable = inversify_1.injectable;
  exports.inject = inversify_1.inject;
  exports.Kernel = inversify_1.Kernel;
  var context = new inversify_2.Kernel();
  exports.context = context;
  var Types = {
    UUID: 'UUID',
    HttpService: 'HttpService',
    Orchestration: 'Orchestration',
    OrchestrationMethods: 'OrchestrationMethodFactory',
    OrchestrationScanner: 'OrchestrationScanner',
    OrchestrationStarter: 'OrchestrationStarter',
    OrchestrationMetadata: 'OrchestrationMetadata',
    Template: 'Template',
    Storage: 'Storage',
    ServiceStarterFactory: 'ServiceStarterFactory',
    I18N: 'I18N',
    Language: 'Language'
  };
  exports.Types = Types;
});

})();
(function() {
var define = $__System.amdDefine;
define("55", ["require", "exports", "4", "27", "5"], function(require, exports, tslib_1, user_choice_1, context_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var HiddenDisplay = (function() {
    function HiddenDisplay() {}
    HiddenDisplay.prototype.close = function() {
      return;
    };
    return HiddenDisplay;
  }());
  exports.HiddenDisplay = HiddenDisplay;
  var HiddenReporter = (function() {
    function HiddenReporter() {
      this.wait = {
        userChoice: function() {
          return Promise.reject(user_choice_1.UserChoice.CANCEL);
        },
        userInstall: function() {
          return Promise.resolve();
        }
      };
      this.alert = {
        searching: function() {
          return new HiddenDisplay();
        },
        updating: function() {
          return new HiddenDisplay();
        },
        installing: function() {
          return new HiddenDisplay();
        },
        starting: function() {
          return new HiddenDisplay();
        },
        error: function(_) {
          return new HiddenDisplay();
        },
        success: function(_) {
          return new HiddenDisplay();
        },
        show: function(_) {
          return new HiddenDisplay();
        }
      };
    }
    HiddenReporter = tslib_1.__decorate([context_1.injectable()], HiddenReporter);
    return HiddenReporter;
  }());
  exports.HiddenReporter = HiddenReporter;
});

})();
(function() {
var define = $__System.amdDefine;
define("56", ["require", "exports"], function(require, exports) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var DisplayType;
  (function(DisplayType) {
    DisplayType[DisplayType["INFO"] = 0] = "INFO";
    DisplayType[DisplayType["ERROR"] = 1] = "ERROR";
    DisplayType[DisplayType["SUCCESS"] = 2] = "SUCCESS";
    DisplayType[DisplayType["LOADING"] = 3] = "LOADING";
  })(DisplayType = exports.DisplayType || (exports.DisplayType = {}));
});

})();
(function() {
var define = $__System.amdDefine;
define("27", ["require", "exports"], function(require, exports) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var UserChoice;
  (function(UserChoice) {
    UserChoice[UserChoice["DOWNLOAD"] = 0] = "DOWNLOAD";
    UserChoice[UserChoice["RETRY"] = 1] = "RETRY";
    UserChoice[UserChoice["CANCEL"] = 2] = "CANCEL";
  })(UserChoice = exports.UserChoice || (exports.UserChoice = {}));
});

})();
(function() {
var define = $__System.amdDefine;
define("1a", ["require", "exports", "4", "55", "56", "27"], function(require, exports, tslib_1, hidden_reporter_1, template_1, user_choice_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  tslib_1.__exportStar(hidden_reporter_1, exports);
  tslib_1.__exportStar(template_1, exports);
  tslib_1.__exportStar(user_choice_1, exports);
});

})();
(function() {
var define = $__System.amdDefine;
define("20", ["require", "exports", "19"], function(require, exports, error_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var OperationalSystem;
  (function(OperationalSystem) {
    OperationalSystem[OperationalSystem["Windows"] = 0] = "Windows";
    OperationalSystem[OperationalSystem["MacOS"] = 1] = "MacOS";
    OperationalSystem[OperationalSystem["UNIX"] = 2] = "UNIX";
    OperationalSystem[OperationalSystem["Linux"] = 3] = "Linux";
    OperationalSystem[OperationalSystem["Unknown"] = 4] = "Unknown";
  })(OperationalSystem = exports.OperationalSystem || (exports.OperationalSystem = {}));
  var Browser;
  (function(Browser) {
    Browser[Browser["Opera"] = 0] = "Opera";
    Browser[Browser["Firefox"] = 1] = "Firefox";
    Browser[Browser["Safari"] = 2] = "Safari";
    Browser[Browser["Chrome"] = 3] = "Chrome";
    Browser[Browser["IE"] = 4] = "IE";
    Browser[Browser["Edge"] = 5] = "Edge";
    Browser[Browser["Blink"] = 6] = "Blink";
    Browser[Browser["Unknown"] = 7] = "Unknown";
  })(Browser = exports.Browser || (exports.Browser = {}));
  var OSS = [{
    type: OperationalSystem.Windows,
    test: /^Win/g
  }, {
    type: OperationalSystem.MacOS,
    test: /^Mac/g
  }, {
    type: OperationalSystem.UNIX,
    test: /^X11/g
  }, {
    type: OperationalSystem.Linux,
    test: /^Linux/g
  }];
  var BrowserUtils = (function() {
    function BrowserUtils() {}
    BrowserUtils.getOperationalSystem = function(platform) {
      if (platform === void 0) {
        platform = navigator.platform;
      }
      var os = OSS.find(function(_a) {
        var test = _a.test;
        return platform.match(test) !== null;
      });
      return os ? os.type : OperationalSystem.Unknown;
    };
    BrowserUtils.createIFrame = function(url) {
      var iframe = document.createElement('iframe');
      iframe.src = url;
      iframe.style.display = 'none';
      document.body.appendChild(iframe);
      setTimeout(function() {
        return document.body.removeChild(iframe);
      }, 1000);
      return iframe;
    };
    BrowserUtils.getBrowser = function() {
      var global = window;
      if ((!!global.opr && !!global.opr.addons) || !!global.opera || navigator.userAgent.indexOf(' OPR/') >= 0) {
        return Browser.Opera;
      }
      if (typeof global.InstallTrigger !== 'undefined') {
        return Browser.Firefox;
      }
      if (Object.prototype.toString.call(global.HTMLElement).indexOf('Constructor') > 0) {
        return Browser.Safari;
      }
      if (false || !!global.document.documentMode) {
        return Browser.IE;
      }
      if (!!global.StyleMedia) {
        return Browser.Edge;
      }
      if (!!global.chrome && !!global.chrome.webstore) {
        return Browser.Chrome;
      }
      if (!!global.CSS) {
        return Browser.Blink;
      }
      return Browser.Unknown;
    };
    BrowserUtils.getPath = function(mod) {
      var System = window.System;
      var requirejs = window.requirejs;
      var path;
      if (System) {
        path = System.normalizeSync(mod);
      } else if (requirejs) {
        path = requirejs.toUrl(mod);
      } else {
        throw new error_1.UnsupportedOperationError();
      }
      return BrowserUtils.parsePath(mod, path);
    };
    BrowserUtils.parsePath = function(module, path) {
      var name = module.indexOf('/') === -1 ? "/" + module : module.match(/.+(\/[^\/]+)$/)[1];
      var filenameRegexp = /(\/[^\/]+)\.\w+$/g;
      var pathRegexp = /\/[^\/]+$/g;
      var argsRegexp = /\?[^\?]+$/g;
      var r = path.replace(filenameRegexp, function(_, filename) {
        return filename;
      }).replace(argsRegexp, '').replace(pathRegexp, function(match) {
        return match.startsWith(name) ? match : '';
      });
      return r;
    };
    BrowserUtils.getExtension = function(os) {
      if (os === void 0) {
        os = this.getOperationalSystem();
      }
      switch (os) {
        case OperationalSystem.Windows:
          return 'exe';
        case OperationalSystem.Linux:
          return 'sh';
        default:
          throw new error_1.UnsupportedOperationError('unknow extension');
      }
    };
    BrowserUtils.encodeParams = function(params) {
      return Object.keys(params).reduce(function(old, param) {
        if (params[param] === undefined) {
          return old;
        }
        var value = encodeURIComponent(params[param]);
        var current = param + "=" + value;
        return old ? old + "&" + current : current;
      }, '');
    };
    BrowserUtils.isSupported = function() {
      return window.btoa !== undefined && window.atob !== undefined;
    };
    return BrowserUtils;
  }());
  exports.BrowserUtils = BrowserUtils;
});

})();
(function() {
var define = $__System.amdDefine;
var __extends;
var __assign;
var __rest;
var __decorate;
var __param;
var __metadata;
var __awaiter;
var __generator;
var __exportStar;
var __values;
var __read;
var __spread;
var __await;
var __asyncGenerator;
var __asyncDelegator;
var __asyncValues;
var __makeTemplateObject;
var __importStar;
var __importDefault;
(function(factory) {
  var root = typeof global === "object" ? global : typeof self === "object" ? self : typeof this === "object" ? this : {};
  if (typeof define === "function" && define.amd) {
    define("4", ["exports"], function(exports) {
      factory(createExporter(root, createExporter(exports)));
    }) && define("tslib", ["4"], function(m) {
      return m;
    });
  } else if (typeof module === "object" && typeof module.exports === "object") {
    factory(createExporter(root, createExporter(module.exports)));
  } else {
    factory(createExporter(root));
  }
  function createExporter(exports, previous) {
    if (exports !== root) {
      if (typeof Object.create === "function") {
        Object.defineProperty(exports, "__esModule", {value: true});
      } else {
        exports.__esModule = true;
      }
    }
    return function(id, v) {
      return exports[id] = previous ? previous(id, v) : v;
    };
  }
})(function(exporter) {
  var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
    d.__proto__ = b;
  }) || function(d, b) {
    for (var p in b)
      if (b.hasOwnProperty(p))
        d[p] = b[p];
  };
  __extends = function(d, b) {
    extendStatics(d, b);
    function __() {
      this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
  };
  __assign = Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  __rest = function(s, e) {
    var t = {};
    for (var p in s)
      if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0,
          p = Object.getOwnPropertySymbols(s); i < p.length; i++)
        if (e.indexOf(p[i]) < 0)
          t[p[i]] = s[p[i]];
    return t;
  };
  __decorate = function(decorators, target, key, desc) {
    var c = arguments.length,
        r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc,
        d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
      r = Reflect.decorate(decorators, target, key, desc);
    else
      for (var i = decorators.length - 1; i >= 0; i--)
        if (d = decorators[i])
          r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
  };
  __param = function(paramIndex, decorator) {
    return function(target, key) {
      decorator(target, key, paramIndex);
    };
  };
  __metadata = function(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function")
      return Reflect.metadata(metadataKey, metadataValue);
  };
  __awaiter = function(thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function(resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : new P(function(resolve) {
          resolve(result.value);
        }).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  };
  __generator = function(thisArg, body) {
    var _ = {
      label: 0,
      sent: function() {
        if (t[0] & 1)
          throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
        f,
        y,
        t,
        g;
    return g = {
      next: verb(0),
      "throw": verb(1),
      "return": verb(2)
    }, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
      return this;
    }), g;
    function verb(n) {
      return function(v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f)
        throw new TypeError("Generator is already executing.");
      while (_)
        try {
          if (f = 1, y && (t = y[op[0] & 2 ? "return" : op[0] ? "throw" : "next"]) && !(t = t.call(y, op[1])).done)
            return t;
          if (y = 0, t)
            op = [0, t.value];
          switch (op[0]) {
            case 0:
            case 1:
              t = op;
              break;
            case 4:
              _.label++;
              return {
                value: op[1],
                done: false
              };
            case 5:
              _.label++;
              y = op[1];
              op = [0];
              continue;
            case 7:
              op = _.ops.pop();
              _.trys.pop();
              continue;
            default:
              if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                _ = 0;
                continue;
              }
              if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) {
                _.label = op[1];
                break;
              }
              if (op[0] === 6 && _.label < t[1]) {
                _.label = t[1];
                t = op;
                break;
              }
              if (t && _.label < t[2]) {
                _.label = t[2];
                _.ops.push(op);
                break;
              }
              if (t[2])
                _.ops.pop();
              _.trys.pop();
              continue;
          }
          op = body.call(thisArg, _);
        } catch (e) {
          op = [6, e];
          y = 0;
        } finally {
          f = t = 0;
        }
      if (op[0] & 5)
        throw op[1];
      return {
        value: op[0] ? op[1] : void 0,
        done: true
      };
    }
  };
  __exportStar = function(m, exports) {
    for (var p in m)
      if (!exports.hasOwnProperty(p))
        exports[p] = m[p];
  };
  __values = function(o) {
    var m = typeof Symbol === "function" && o[Symbol.iterator],
        i = 0;
    if (m)
      return m.call(o);
    return {next: function() {
        if (o && i >= o.length)
          o = void 0;
        return {
          value: o && o[i++],
          done: !o
        };
      }};
  };
  __read = function(o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m)
      return o;
    var i = m.call(o),
        r,
        ar = [],
        e;
    try {
      while ((n === void 0 || n-- > 0) && !(r = i.next()).done)
        ar.push(r.value);
    } catch (error) {
      e = {error: error};
    } finally {
      try {
        if (r && !r.done && (m = i["return"]))
          m.call(i);
      } finally {
        if (e)
          throw e.error;
      }
    }
    return ar;
  };
  __spread = function() {
    for (var ar = [],
        i = 0; i < arguments.length; i++)
      ar = ar.concat(__read(arguments[i]));
    return ar;
  };
  __await = function(v) {
    return this instanceof __await ? (this.v = v, this) : new __await(v);
  };
  __asyncGenerator = function(thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator)
      throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []),
        i,
        q = [];
    return i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i;
    function verb(n) {
      if (g[n])
        i[n] = function(v) {
          return new Promise(function(a, b) {
            q.push([n, v, a, b]) > 1 || resume(n, v);
          });
        };
    }
    function resume(n, v) {
      try {
        step(g[n](v));
      } catch (e) {
        settle(q[0][3], e);
      }
    }
    function step(r) {
      r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
    }
    function fulfill(value) {
      resume("next", value);
    }
    function reject(value) {
      resume("throw", value);
    }
    function settle(f, v) {
      if (f(v), q.shift(), q.length)
        resume(q[0][0], q[0][1]);
    }
  };
  __asyncDelegator = function(o) {
    var i,
        p;
    return i = {}, verb("next"), verb("throw", function(e) {
      throw e;
    }), verb("return"), i[Symbol.iterator] = function() {
      return this;
    }, i;
    function verb(n, f) {
      i[n] = o[n] ? function(v) {
        return (p = !p) ? {
          value: __await(o[n](v)),
          done: n === "return"
        } : f ? f(v) : v;
      } : f;
    }
  };
  __asyncValues = function(o) {
    if (!Symbol.asyncIterator)
      throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator],
        i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i);
    function verb(n) {
      i[n] = o[n] && function(v) {
        return new Promise(function(resolve, reject) {
          v = o[n](v), settle(resolve, reject, v.done, v.value);
        });
      };
    }
    function settle(resolve, reject, d, v) {
      Promise.resolve(v).then(function(v) {
        resolve({
          value: v,
          done: d
        });
      }, reject);
    }
  };
  __makeTemplateObject = function(cooked, raw) {
    if (Object.defineProperty) {
      Object.defineProperty(cooked, "raw", {value: raw});
    } else {
      cooked.raw = raw;
    }
    return cooked;
  };
  __importStar = function(mod) {
    if (mod && mod.__esModule)
      return mod;
    var result = {};
    if (mod != null)
      for (var k in mod)
        if (Object.hasOwnProperty.call(mod, k))
          result[k] = mod[k];
    result["default"] = mod;
    return result;
  };
  __importDefault = function(mod) {
    return (mod && mod.__esModule) ? mod : {"default": mod};
  };
  exporter("__extends", __extends);
  exporter("__assign", __assign);
  exporter("__rest", __rest);
  exporter("__decorate", __decorate);
  exporter("__param", __param);
  exporter("__metadata", __metadata);
  exporter("__awaiter", __awaiter);
  exporter("__generator", __generator);
  exporter("__exportStar", __exportStar);
  exporter("__values", __values);
  exporter("__read", __read);
  exporter("__spread", __spread);
  exporter("__await", __await);
  exporter("__asyncGenerator", __asyncGenerator);
  exporter("__asyncDelegator", __asyncDelegator);
  exporter("__asyncValues", __asyncValues);
  exporter("__makeTemplateObject", __makeTemplateObject);
  exporter("__importStar", __importStar);
  exporter("__importDefault", __importDefault);
});

})();
(function() {
var define = $__System.amdDefine;
define("19", ["require", "exports", "4"], function(require, exports, tslib_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  var Err = (function() {
    function Err(message) {
      this.message = message;
    }
    return Err;
  }());
  exports.Err = Err;
  var UnsupportedOperationalSystemError = (function(_super) {
    tslib_1.__extends(UnsupportedOperationalSystemError, _super);
    function UnsupportedOperationalSystemError() {
      return _super !== null && _super.apply(this, arguments) || this;
    }
    return UnsupportedOperationalSystemError;
  }(Err));
  exports.UnsupportedOperationalSystemError = UnsupportedOperationalSystemError;
  var UnsupportedOperationError = (function(_super) {
    tslib_1.__extends(UnsupportedOperationError, _super);
    function UnsupportedOperationError() {
      return _super !== null && _super.apply(this, arguments) || this;
    }
    return UnsupportedOperationError;
  }(Err));
  exports.UnsupportedOperationError = UnsupportedOperationError;
  var UnavailableServiceError = (function(_super) {
    tslib_1.__extends(UnavailableServiceError, _super);
    function UnavailableServiceError(_a) {
      var release = _a.release;
      return _super.call(this, release) || this;
    }
    return UnavailableServiceError;
  }(Err));
  exports.UnavailableServiceError = UnavailableServiceError;
  var InvalidTemplateError = (function(_super) {
    tslib_1.__extends(InvalidTemplateError, _super);
    function InvalidTemplateError() {
      return _super !== null && _super.apply(this, arguments) || this;
    }
    return InvalidTemplateError;
  }(Err));
  exports.InvalidTemplateError = InvalidTemplateError;
  var NotFoundError = (function(_super) {
    tslib_1.__extends(NotFoundError, _super);
    function NotFoundError() {
      return _super !== null && _super.apply(this, arguments) || this;
    }
    return NotFoundError;
  }(Err));
  exports.NotFoundError = NotFoundError;
  var UpdateCicleError = (function(_super) {
    tslib_1.__extends(UpdateCicleError, _super);
    function UpdateCicleError() {
      return _super !== null && _super.apply(this, arguments) || this;
    }
    return UpdateCicleError;
  }(Err));
  exports.UpdateCicleError = UpdateCicleError;
  var BematechError = (function(_super) {
    tslib_1.__extends(BematechError, _super);
    function BematechError() {
      return _super !== null && _super.apply(this, arguments) || this;
    }
    return BematechError;
  }(Err));
  exports.BematechError = BematechError;
});

})();
(function() {
var define = $__System.amdDefine;
define("57", ["require", "exports", "4", "28", "5", "2a", "29", "26", "3", "23", "17", "18", "21", "1b", "2c", "2e", "1a", "20", "17", "19", "5", "57"], function(require, exports, tslib_1, http_service_1, context_1, service_starter_factory_1, orchestration_1, orchestration_starter_1, cookie_storage_1, orchestration_methods_1, i18n_1, las_configuration_1, orchestration_scanner_1, OrchestrationMetadata, index_1, index_2, index_3, browser_utils_1, i18n_2, error_1, context_2, las_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  tslib_1.__exportStar(index_1, exports);
  tslib_1.__exportStar(index_2, exports);
  tslib_1.__exportStar(index_3, exports);
  tslib_1.__exportStar(browser_utils_1, exports);
  tslib_1.__exportStar(i18n_2, exports);
  tslib_1.__exportStar(error_1, exports);
  tslib_1.__exportStar(context_2, exports);
  tslib_1.__exportStar(las_1, exports);
  var Las = (function() {
    function Las(context) {
      this.context = context;
      this._configured = false;
      context.bind(context_1.Types.HttpService).to(http_service_1.HttpService);
      context.bind(context_1.Types.OrchestrationMethods).to(orchestration_methods_1.OrchestrationMethods).inSingletonScope();
      context.bind(context_1.Types.OrchestrationStarter).to(orchestration_starter_1.OrchestrationStarter).inSingletonScope();
      context.bind(context_1.Types.OrchestrationScanner).to(orchestration_scanner_1.OrchestrationScanner).inSingletonScope();
      context.bind(context_1.Types.Storage).to(cookie_storage_1.CookieStorage).inSingletonScope();
      context.bind(context_1.Types.ServiceStarterFactory).to(service_starter_factory_1.ServiceStarterFactory).inSingletonScope();
      context.bind(context_1.Types.Orchestration).to(orchestration_1.Orchestration).inSingletonScope();
      context.bind(context_1.Types.OrchestrationMetadata).toConstantValue(OrchestrationMetadata);
      context.bind(context_1.Types.I18N).to(i18n_1.I18N).inSingletonScope();
    }
    Las.prototype.configure = function(method) {
      var _this = this;
      if (this._configured) {
        throw new Error('already configured');
      }
      this._configured = true;
      var syntax = new las_configuration_1.LasConfigurationSyntax();
      method(syntax);
      var context = this.context;
      this._autoStartServices = syntax.autoStartServices;
      context.bind(context_1.Types.Template).to(syntax.reporter).inSingletonScope();
      context.bind(context_1.Types.UUID).toConstantValue(syntax.uuid);
      context.bind(context_1.Types.Language).toConstantValue(syntax.language);
      syntax.services.forEach(function(service) {
        return _this.register(service);
      });
      return this;
    };
    Object.defineProperty(Las.prototype, "i18n", {
      get: function() {
        if (!this.$i18n) {
          this.$i18n = this.context.get(context_1.Types.I18N);
        }
        return this.$i18n;
      },
      enumerable: true,
      configurable: true
    });
    Las.prototype.getHostname = function() {
      var _this = this;
      if (!this.$hostname) {
        this.$hostname = this.context.get(context_1.Types.OrchestrationStarter).start().then(function(info) {
          return _this.hostname = info.hostname;
        });
      }
      return this.$hostname;
    };
    Las.prototype.register = function(service) {
      var _this = this;
      return this.afterConfigure(function() {
        _this.context.bind(service).to(service).inSingletonScope();
        _this._autoStartServices && setTimeout(function() {
          var instance = _this.context.get(service);
          instance.starter.install().catch(function() {
            return;
          });
        });
      });
    };
    Las.prototype.get = function(service) {
      var _this = this;
      return this.afterConfigure(function() {
        if (!_this.context.isBound(service)) {
          console.warn("[WARNING] considere adicionar [[" + service.name + "]] \u00E0 [[las::configure::withServices]]");
          _this.register(service);
        }
        return _this.context.get(service);
      });
    };
    Object.defineProperty(Las.prototype, "reporter", {
      get: function() {
        return this.context.get(context_1.Types.Template);
      },
      enumerable: true,
      configurable: true
    });
    Las.prototype.start = function() {
      var _this = this;
      return this.afterConfigure(function() {
        return _this.context.get(context_1.Types.OrchestrationStarter).start().then(function(_a) {
          var hostname = _a.hostname;
          _this.hostname = hostname;
          return;
        });
      });
    };
    Las.prototype.afterConfigure = function(callback) {
      if (!this._configured) {
        this.configure(function(configuration) {
          return configuration.withDefaults();
        });
      }
      return callback();
    };
    return Las;
  }());
  exports.Las = Las;
  exports.las = new Las(context_1.context);
});

})();
(function() {
var define = $__System.amdDefine;
define("58", ["require", "exports", "4", "57", "57"], function(require, exports, tslib_1, mod, las_1) {
  "use strict";
  Object.defineProperty(exports, "__esModule", {value: true});
  tslib_1.__exportStar(las_1, exports);
  exports.default = mod;
});

})();
(function() {
var define = $__System.amdDefine;
define("1", ["58"], function(module) {
  return module;
});

})();
})
(function(factory) {
  if (typeof define == 'function' && define.amd)
    define([], factory);
  else if (typeof module == 'object' && module.exports && typeof require == 'function')
    module.exports = factory();
  else
    factory();
});