const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, createVNode, withCtx, createBlock, withKeys, withModifiers, createCommentVNode, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};

/**!
 * Sortable 1.15.7
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o,
    r,
    i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}

var version = "1.15.7";

function userAgent(pattern) {
  if (typeof window !== 'undefined' && window.navigator) {
    return !! /*@__PURE__*/navigator.userAgent.match(pattern);
  }
}
var IE11OrLess = userAgent(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i);
var Edge = userAgent(/Edge/i);
var FireFox = userAgent(/firefox/i);
var Safari = userAgent(/safari/i) && !userAgent(/chrome/i) && !userAgent(/android/i);
var IOS = userAgent(/iP(ad|od|hone)/i);
var ChromeForAndroid = userAgent(/chrome/i) && userAgent(/android/i);

var captureMode = {
  capture: false,
  passive: false
};
function on(el, event, fn) {
  el.addEventListener(event, fn, !IE11OrLess && captureMode);
}
function off(el, event, fn) {
  el.removeEventListener(event, fn, !IE11OrLess && captureMode);
}
function matches( /**HTMLElement*/el, /**String*/selector) {
  if (!selector) return;
  selector[0] === '>' && (selector = selector.substring(1));
  if (el) {
    try {
      if (el.matches) {
        return el.matches(selector);
      } else if (el.msMatchesSelector) {
        return el.msMatchesSelector(selector);
      } else if (el.webkitMatchesSelector) {
        return el.webkitMatchesSelector(selector);
      }
    } catch (_) {
      return false;
    }
  }
  return false;
}
function getParentOrHost(el) {
  return el.host && el !== document && el.host.nodeType && el.host !== el ? el.host : el.parentNode;
}
function closest( /**HTMLElement*/el, /**String*/selector, /**HTMLElement*/ctx, includeCTX) {
  if (el) {
    ctx = ctx || document;
    do {
      if (selector != null && (selector[0] === '>' ? el.parentNode === ctx && matches(el, selector) : matches(el, selector)) || includeCTX && el === ctx) {
        return el;
      }
      if (el === ctx) break;
      /* jshint boss:true */
    } while (el = getParentOrHost(el));
  }
  return null;
}
var R_SPACE = /\s+/g;
function toggleClass(el, name, state) {
  if (el && name) {
    if (el.classList) {
      el.classList[state ? 'add' : 'remove'](name);
    } else {
      var className = (' ' + el.className + ' ').replace(R_SPACE, ' ').replace(' ' + name + ' ', ' ');
      el.className = (className + (state ? ' ' + name : '')).replace(R_SPACE, ' ');
    }
  }
}
function css(el, prop, val) {
  var style = el && el.style;
  if (style) {
    if (val === void 0) {
      if (document.defaultView && document.defaultView.getComputedStyle) {
        val = document.defaultView.getComputedStyle(el, '');
      } else if (el.currentStyle) {
        val = el.currentStyle;
      }
      return prop === void 0 ? val : val[prop];
    } else {
      if (!(prop in style) && prop.indexOf('webkit') === -1) {
        prop = '-webkit-' + prop;
      }
      style[prop] = val + (typeof val === 'string' ? '' : 'px');
    }
  }
}
function matrix(el, selfOnly) {
  var appliedTransforms = '';
  if (typeof el === 'string') {
    appliedTransforms = el;
  } else {
    do {
      var transform = css(el, 'transform');
      if (transform && transform !== 'none') {
        appliedTransforms = transform + ' ' + appliedTransforms;
      }
      /* jshint boss:true */
    } while (!selfOnly && (el = el.parentNode));
  }
  var matrixFn = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
  /*jshint -W056 */
  return matrixFn && new matrixFn(appliedTransforms);
}
function find(ctx, tagName, iterator) {
  if (ctx) {
    var list = ctx.getElementsByTagName(tagName),
      i = 0,
      n = list.length;
    if (iterator) {
      for (; i < n; i++) {
        iterator(list[i], i);
      }
    }
    return list;
  }
  return [];
}
function getWindowScrollingElement() {
  var scrollingElement = document.scrollingElement;
  if (scrollingElement) {
    return scrollingElement;
  } else {
    return document.documentElement;
  }
}

/**
 * Returns the "bounding client rect" of given element
 * @param  {HTMLElement} el                       The element whose boundingClientRect is wanted
 * @param  {[Boolean]} relativeToContainingBlock  Whether the rect should be relative to the containing block of (including) the container
 * @param  {[Boolean]} relativeToNonStaticParent  Whether the rect should be relative to the relative parent of (including) the contaienr
 * @param  {[Boolean]} undoScale                  Whether the container's scale() should be undone
 * @param  {[HTMLElement]} container              The parent the element will be placed in
 * @return {Object}                               The boundingClientRect of el, with specified adjustments
 */
function getRect(el, relativeToContainingBlock, relativeToNonStaticParent, undoScale, container) {
  if (!el.getBoundingClientRect && el !== window) return;
  var elRect, top, left, bottom, right, height, width;
  if (el !== window && el.parentNode && el !== getWindowScrollingElement()) {
    elRect = el.getBoundingClientRect();
    top = elRect.top;
    left = elRect.left;
    bottom = elRect.bottom;
    right = elRect.right;
    height = elRect.height;
    width = elRect.width;
  } else {
    top = 0;
    left = 0;
    bottom = window.innerHeight;
    right = window.innerWidth;
    height = window.innerHeight;
    width = window.innerWidth;
  }
  if ((relativeToContainingBlock || relativeToNonStaticParent) && el !== window) {
    // Adjust for translate()
    container = container || el.parentNode;

    // solves #1123 (see: https://stackoverflow.com/a/37953806/6088312)
    // Not needed on <= IE11
    if (!IE11OrLess) {
      do {
        if (container && container.getBoundingClientRect && (css(container, 'transform') !== 'none' || relativeToNonStaticParent && css(container, 'position') !== 'static')) {
          var containerRect = container.getBoundingClientRect();

          // Set relative to edges of padding box of container
          top -= containerRect.top + parseInt(css(container, 'border-top-width'));
          left -= containerRect.left + parseInt(css(container, 'border-left-width'));
          bottom = top + elRect.height;
          right = left + elRect.width;
          break;
        }
        /* jshint boss:true */
      } while (container = container.parentNode);
    }
  }
  if (undoScale && el !== window) {
    // Adjust for scale()
    var elMatrix = matrix(container || el),
      scaleX = elMatrix && elMatrix.a,
      scaleY = elMatrix && elMatrix.d;
    if (elMatrix) {
      top /= scaleY;
      left /= scaleX;
      width /= scaleX;
      height /= scaleY;
      bottom = top + height;
      right = left + width;
    }
  }
  return {
    top: top,
    left: left,
    bottom: bottom,
    right: right,
    width: width,
    height: height
  };
}

/**
 * Checks if a side of an element is scrolled past a side of its parents
 * @param  {HTMLElement}  el           The element who's side being scrolled out of view is in question
 * @param  {String}       elSide       Side of the element in question ('top', 'left', 'right', 'bottom')
 * @param  {String}       parentSide   Side of the parent in question ('top', 'left', 'right', 'bottom')
 * @return {HTMLElement}               The parent scroll element that the el's side is scrolled past, or null if there is no such element
 */
function isScrolledPast(el, elSide, parentSide) {
  var parent = getParentAutoScrollElement(el, true),
    elSideVal = getRect(el)[elSide];

  /* jshint boss:true */
  while (parent) {
    var parentSideVal = getRect(parent)[parentSide],
      visible = void 0;
    {
      visible = elSideVal >= parentSideVal;
    }
    if (!visible) return parent;
    if (parent === getWindowScrollingElement()) break;
    parent = getParentAutoScrollElement(parent, false);
  }
  return false;
}

/**
 * Gets nth child of el, ignoring hidden children, sortable's elements (does not ignore clone if it's visible)
 * and non-draggable elements
 * @param  {HTMLElement} el       The parent element
 * @param  {Number} childNum      The index of the child
 * @param  {Object} options       Parent Sortable's options
 * @return {HTMLElement}          The child at index childNum, or null if not found
 */
function getChild(el, childNum, options, includeDragEl) {
  var currentChild = 0,
    i = 0,
    children = el.children;
  while (i < children.length) {
    if (children[i].style.display !== 'none' && children[i] !== Sortable.ghost && (includeDragEl || children[i] !== Sortable.dragged) && closest(children[i], options.draggable, el, false)) {
      if (currentChild === childNum) {
        return children[i];
      }
      currentChild++;
    }
    i++;
  }
  return null;
}

/**
 * Gets the last child in the el, ignoring ghostEl or invisible elements (clones)
 * @param  {HTMLElement} el       Parent element
 * @param  {selector} selector    Any other elements that should be ignored
 * @return {HTMLElement}          The last child, ignoring ghostEl
 */
function lastChild(el, selector) {
  var last = el.lastElementChild;
  while (last && (last === Sortable.ghost || css(last, 'display') === 'none' || selector && !matches(last, selector))) {
    last = last.previousElementSibling;
  }
  return last || null;
}

/**
 * Returns the index of an element within its parent for a selected set of
 * elements
 * @param  {HTMLElement} el
 * @param  {selector} selector
 * @return {number}
 */
function index(el, selector) {
  var index = 0;
  if (!el || !el.parentNode) {
    return -1;
  }

  /* jshint boss:true */
  while (el = el.previousElementSibling) {
    if (el.nodeName.toUpperCase() !== 'TEMPLATE' && el !== Sortable.clone && (!selector || matches(el, selector))) {
      index++;
    }
  }
  return index;
}

/**
 * Returns the scroll offset of the given element, added with all the scroll offsets of parent elements.
 * The value is returned in real pixels.
 * @param  {HTMLElement} el
 * @return {Array}             Offsets in the format of [left, top]
 */
function getRelativeScrollOffset(el) {
  var offsetLeft = 0,
    offsetTop = 0,
    winScroller = getWindowScrollingElement();
  if (el) {
    do {
      var elMatrix = matrix(el),
        scaleX = elMatrix.a,
        scaleY = elMatrix.d;
      offsetLeft += el.scrollLeft * scaleX;
      offsetTop += el.scrollTop * scaleY;
    } while (el !== winScroller && (el = el.parentNode));
  }
  return [offsetLeft, offsetTop];
}

/**
 * Returns the index of the object within the given array
 * @param  {Array} arr   Array that may or may not hold the object
 * @param  {Object} obj  An object that has a key-value pair unique to and identical to a key-value pair in the object you want to find
 * @return {Number}      The index of the object in the array, or -1
 */
function indexOfObject(arr, obj) {
  for (var i in arr) {
    if (!arr.hasOwnProperty(i)) continue;
    for (var key in obj) {
      if (obj.hasOwnProperty(key) && obj[key] === arr[i][key]) return Number(i);
    }
  }
  return -1;
}
function getParentAutoScrollElement(el, includeSelf) {
  // skip to window
  if (!el || !el.getBoundingClientRect) return getWindowScrollingElement();
  var elem = el;
  var gotSelf = false;
  do {
    // we don't need to get elem css if it isn't even overflowing in the first place (performance)
    if (elem.clientWidth < elem.scrollWidth || elem.clientHeight < elem.scrollHeight) {
      var elemCSS = css(elem);
      if (elem.clientWidth < elem.scrollWidth && (elemCSS.overflowX == 'auto' || elemCSS.overflowX == 'scroll') || elem.clientHeight < elem.scrollHeight && (elemCSS.overflowY == 'auto' || elemCSS.overflowY == 'scroll')) {
        if (!elem.getBoundingClientRect || elem === document.body) return getWindowScrollingElement();
        if (gotSelf || includeSelf) return elem;
        gotSelf = true;
      }
    }
    /* jshint boss:true */
  } while (elem = elem.parentNode);
  return getWindowScrollingElement();
}
function extend(dst, src) {
  if (dst && src) {
    for (var key in src) {
      if (src.hasOwnProperty(key)) {
        dst[key] = src[key];
      }
    }
  }
  return dst;
}
function isRectEqual(rect1, rect2) {
  return Math.round(rect1.top) === Math.round(rect2.top) && Math.round(rect1.left) === Math.round(rect2.left) && Math.round(rect1.height) === Math.round(rect2.height) && Math.round(rect1.width) === Math.round(rect2.width);
}
var _throttleTimeout;
function throttle(callback, ms) {
  return function () {
    if (!_throttleTimeout) {
      var args = arguments,
        _this = this;
      if (args.length === 1) {
        callback.call(_this, args[0]);
      } else {
        callback.apply(_this, args);
      }
      _throttleTimeout = setTimeout(function () {
        _throttleTimeout = void 0;
      }, ms);
    }
  };
}
function cancelThrottle() {
  clearTimeout(_throttleTimeout);
  _throttleTimeout = void 0;
}
function scrollBy(el, x, y) {
  el.scrollLeft += x;
  el.scrollTop += y;
}
function clone(el) {
  var Polymer = window.Polymer;
  var $ = window.jQuery || window.Zepto;
  if (Polymer && Polymer.dom) {
    return Polymer.dom(el).cloneNode(true);
  } else if ($) {
    return $(el).clone(true)[0];
  } else {
    return el.cloneNode(true);
  }
}
function getChildContainingRectFromElement(container, options, ghostEl) {
  var rect = {};
  Array.from(container.children).forEach(function (child) {
    var _rect$left, _rect$top, _rect$right, _rect$bottom;
    if (!closest(child, options.draggable, container, false) || child.animated || child === ghostEl) return;
    var childRect = getRect(child);
    rect.left = Math.min((_rect$left = rect.left) !== null && _rect$left !== void 0 ? _rect$left : Infinity, childRect.left);
    rect.top = Math.min((_rect$top = rect.top) !== null && _rect$top !== void 0 ? _rect$top : Infinity, childRect.top);
    rect.right = Math.max((_rect$right = rect.right) !== null && _rect$right !== void 0 ? _rect$right : -Infinity, childRect.right);
    rect.bottom = Math.max((_rect$bottom = rect.bottom) !== null && _rect$bottom !== void 0 ? _rect$bottom : -Infinity, childRect.bottom);
  });
  rect.width = rect.right - rect.left;
  rect.height = rect.bottom - rect.top;
  rect.x = rect.left;
  rect.y = rect.top;
  return rect;
}
var expando = 'Sortable' + new Date().getTime();

function AnimationStateManager() {
  var animationStates = [],
    animationCallbackId;
  return {
    captureAnimationState: function captureAnimationState() {
      animationStates = [];
      if (!this.options.animation) return;
      var children = [].slice.call(this.el.children);
      children.forEach(function (child) {
        if (css(child, 'display') === 'none' || child === Sortable.ghost) return;
        animationStates.push({
          target: child,
          rect: getRect(child)
        });
        var fromRect = _objectSpread2({}, animationStates[animationStates.length - 1].rect);

        // If animating: compensate for current animation
        if (child.thisAnimationDuration) {
          var childMatrix = matrix(child, true);
          if (childMatrix) {
            fromRect.top -= childMatrix.f;
            fromRect.left -= childMatrix.e;
          }
        }
        child.fromRect = fromRect;
      });
    },
    addAnimationState: function addAnimationState(state) {
      animationStates.push(state);
    },
    removeAnimationState: function removeAnimationState(target) {
      animationStates.splice(indexOfObject(animationStates, {
        target: target
      }), 1);
    },
    animateAll: function animateAll(callback) {
      var _this = this;
      if (!this.options.animation) {
        clearTimeout(animationCallbackId);
        if (typeof callback === 'function') callback();
        return;
      }
      var animating = false,
        animationTime = 0;
      animationStates.forEach(function (state) {
        var time = 0,
          target = state.target,
          fromRect = target.fromRect,
          toRect = getRect(target),
          prevFromRect = target.prevFromRect,
          prevToRect = target.prevToRect,
          animatingRect = state.rect,
          targetMatrix = matrix(target, true);
        if (targetMatrix) {
          // Compensate for current animation
          toRect.top -= targetMatrix.f;
          toRect.left -= targetMatrix.e;
        }
        target.toRect = toRect;
        if (target.thisAnimationDuration) {
          // Could also check if animatingRect is between fromRect and toRect
          if (isRectEqual(prevFromRect, toRect) && !isRectEqual(fromRect, toRect) &&
          // Make sure animatingRect is on line between toRect & fromRect
          (animatingRect.top - toRect.top) / (animatingRect.left - toRect.left) === (fromRect.top - toRect.top) / (fromRect.left - toRect.left)) {
            // If returning to same place as started from animation and on same axis
            time = calculateRealTime(animatingRect, prevFromRect, prevToRect, _this.options);
          }
        }

        // if fromRect != toRect: animate
        if (!isRectEqual(toRect, fromRect)) {
          target.prevFromRect = fromRect;
          target.prevToRect = toRect;
          if (!time) {
            time = _this.options.animation;
          }
          _this.animate(target, animatingRect, toRect, time);
        }
        if (time) {
          animating = true;
          animationTime = Math.max(animationTime, time);
          clearTimeout(target.animationResetTimer);
          target.animationResetTimer = setTimeout(function () {
            target.animationTime = 0;
            target.prevFromRect = null;
            target.fromRect = null;
            target.prevToRect = null;
            target.thisAnimationDuration = null;
          }, time);
          target.thisAnimationDuration = time;
        }
      });
      clearTimeout(animationCallbackId);
      if (!animating) {
        if (typeof callback === 'function') callback();
      } else {
        animationCallbackId = setTimeout(function () {
          if (typeof callback === 'function') callback();
        }, animationTime);
      }
      animationStates = [];
    },
    animate: function animate(target, currentRect, toRect, duration) {
      if (duration) {
        css(target, 'transition', '');
        css(target, 'transform', '');
        var elMatrix = matrix(this.el),
          scaleX = elMatrix && elMatrix.a,
          scaleY = elMatrix && elMatrix.d,
          translateX = (currentRect.left - toRect.left) / (scaleX || 1),
          translateY = (currentRect.top - toRect.top) / (scaleY || 1);
        target.animatingX = !!translateX;
        target.animatingY = !!translateY;
        css(target, 'transform', 'translate3d(' + translateX + 'px,' + translateY + 'px,0)');
        this.forRepaintDummy = repaint(target); // repaint

        css(target, 'transition', 'transform ' + duration + 'ms' + (this.options.easing ? ' ' + this.options.easing : ''));
        css(target, 'transform', 'translate3d(0,0,0)');
        typeof target.animated === 'number' && clearTimeout(target.animated);
        target.animated = setTimeout(function () {
          css(target, 'transition', '');
          css(target, 'transform', '');
          target.animated = false;
          target.animatingX = false;
          target.animatingY = false;
        }, duration);
      }
    }
  };
}
function repaint(target) {
  return target.offsetWidth;
}
function calculateRealTime(animatingRect, fromRect, toRect, options) {
  return Math.sqrt(Math.pow(fromRect.top - animatingRect.top, 2) + Math.pow(fromRect.left - animatingRect.left, 2)) / Math.sqrt(Math.pow(fromRect.top - toRect.top, 2) + Math.pow(fromRect.left - toRect.left, 2)) * options.animation;
}

var plugins = [];
var defaults = {
  initializeByDefault: true
};
var PluginManager = {
  mount: function mount(plugin) {
    // Set default static properties
    for (var option in defaults) {
      if (defaults.hasOwnProperty(option) && !(option in plugin)) {
        plugin[option] = defaults[option];
      }
    }
    plugins.forEach(function (p) {
      if (p.pluginName === plugin.pluginName) {
        throw "Sortable: Cannot mount plugin ".concat(plugin.pluginName, " more than once");
      }
    });
    plugins.push(plugin);
  },
  pluginEvent: function pluginEvent(eventName, sortable, evt) {
    var _this = this;
    this.eventCanceled = false;
    evt.cancel = function () {
      _this.eventCanceled = true;
    };
    var eventNameGlobal = eventName + 'Global';
    plugins.forEach(function (plugin) {
      if (!sortable[plugin.pluginName]) return;
      // Fire global events if it exists in this sortable
      if (sortable[plugin.pluginName][eventNameGlobal]) {
        sortable[plugin.pluginName][eventNameGlobal](_objectSpread2({
          sortable: sortable
        }, evt));
      }

      // Only fire plugin event if plugin is enabled in this sortable,
      // and plugin has event defined
      if (sortable.options[plugin.pluginName] && sortable[plugin.pluginName][eventName]) {
        sortable[plugin.pluginName][eventName](_objectSpread2({
          sortable: sortable
        }, evt));
      }
    });
  },
  initializePlugins: function initializePlugins(sortable, el, defaults, options) {
    plugins.forEach(function (plugin) {
      var pluginName = plugin.pluginName;
      if (!sortable.options[pluginName] && !plugin.initializeByDefault) return;
      var initialized = new plugin(sortable, el, sortable.options);
      initialized.sortable = sortable;
      initialized.options = sortable.options;
      sortable[pluginName] = initialized;

      // Add default options from plugin
      _extends(defaults, initialized.defaults);
    });
    for (var option in sortable.options) {
      if (!sortable.options.hasOwnProperty(option)) continue;
      var modified = this.modifyOption(sortable, option, sortable.options[option]);
      if (typeof modified !== 'undefined') {
        sortable.options[option] = modified;
      }
    }
  },
  getEventProperties: function getEventProperties(name, sortable) {
    var eventProperties = {};
    plugins.forEach(function (plugin) {
      if (typeof plugin.eventProperties !== 'function') return;
      _extends(eventProperties, plugin.eventProperties.call(sortable[plugin.pluginName], name));
    });
    return eventProperties;
  },
  modifyOption: function modifyOption(sortable, name, value) {
    var modifiedValue;
    plugins.forEach(function (plugin) {
      // Plugin must exist on the Sortable
      if (!sortable[plugin.pluginName]) return;

      // If static option listener exists for this option, call in the context of the Sortable's instance of this plugin
      if (plugin.optionListeners && typeof plugin.optionListeners[name] === 'function') {
        modifiedValue = plugin.optionListeners[name].call(sortable[plugin.pluginName], value);
      }
    });
    return modifiedValue;
  }
};

function dispatchEvent(_ref) {
  var sortable = _ref.sortable,
    rootEl = _ref.rootEl,
    name = _ref.name,
    targetEl = _ref.targetEl,
    cloneEl = _ref.cloneEl,
    toEl = _ref.toEl,
    fromEl = _ref.fromEl,
    oldIndex = _ref.oldIndex,
    newIndex = _ref.newIndex,
    oldDraggableIndex = _ref.oldDraggableIndex,
    newDraggableIndex = _ref.newDraggableIndex,
    originalEvent = _ref.originalEvent,
    putSortable = _ref.putSortable,
    extraEventProperties = _ref.extraEventProperties;
  sortable = sortable || rootEl && rootEl[expando];
  if (!sortable) return;
  var evt,
    options = sortable.options,
    onName = 'on' + name.charAt(0).toUpperCase() + name.substr(1);
  // Support for new CustomEvent feature
  if (window.CustomEvent && !IE11OrLess && !Edge) {
    evt = new CustomEvent(name, {
      bubbles: true,
      cancelable: true
    });
  } else {
    evt = document.createEvent('Event');
    evt.initEvent(name, true, true);
  }
  evt.to = toEl || rootEl;
  evt.from = fromEl || rootEl;
  evt.item = targetEl || rootEl;
  evt.clone = cloneEl;
  evt.oldIndex = oldIndex;
  evt.newIndex = newIndex;
  evt.oldDraggableIndex = oldDraggableIndex;
  evt.newDraggableIndex = newDraggableIndex;
  evt.originalEvent = originalEvent;
  evt.pullMode = putSortable ? putSortable.lastPutMode : undefined;
  var allEventProperties = _objectSpread2(_objectSpread2({}, extraEventProperties), PluginManager.getEventProperties(name, sortable));
  for (var option in allEventProperties) {
    evt[option] = allEventProperties[option];
  }
  if (rootEl) {
    rootEl.dispatchEvent(evt);
  }
  if (options[onName]) {
    options[onName].call(sortable, evt);
  }
}

var _excluded = ["evt"];
var pluginEvent = function pluginEvent(eventName, sortable) {
  var _ref = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
    originalEvent = _ref.evt,
    data = _objectWithoutProperties(_ref, _excluded);
  PluginManager.pluginEvent.bind(Sortable)(eventName, sortable, _objectSpread2({
    dragEl: dragEl,
    parentEl: parentEl,
    ghostEl: ghostEl,
    rootEl: rootEl,
    nextEl: nextEl,
    lastDownEl: lastDownEl,
    cloneEl: cloneEl,
    cloneHidden: cloneHidden,
    dragStarted: moved,
    putSortable: putSortable,
    activeSortable: Sortable.active,
    originalEvent: originalEvent,
    oldIndex: oldIndex,
    oldDraggableIndex: oldDraggableIndex,
    newIndex: newIndex,
    newDraggableIndex: newDraggableIndex,
    hideGhostForTarget: _hideGhostForTarget,
    unhideGhostForTarget: _unhideGhostForTarget,
    cloneNowHidden: function cloneNowHidden() {
      cloneHidden = true;
    },
    cloneNowShown: function cloneNowShown() {
      cloneHidden = false;
    },
    dispatchSortableEvent: function dispatchSortableEvent(name) {
      _dispatchEvent({
        sortable: sortable,
        name: name,
        originalEvent: originalEvent
      });
    }
  }, data));
};
function _dispatchEvent(info) {
  dispatchEvent(_objectSpread2({
    putSortable: putSortable,
    cloneEl: cloneEl,
    targetEl: dragEl,
    rootEl: rootEl,
    oldIndex: oldIndex,
    oldDraggableIndex: oldDraggableIndex,
    newIndex: newIndex,
    newDraggableIndex: newDraggableIndex
  }, info));
}
var dragEl,
  parentEl,
  ghostEl,
  rootEl,
  nextEl,
  lastDownEl,
  cloneEl,
  cloneHidden,
  oldIndex,
  newIndex,
  oldDraggableIndex,
  newDraggableIndex,
  activeGroup,
  putSortable,
  awaitingDragStarted = false,
  ignoreNextClick = false,
  sortables = [],
  tapEvt,
  touchEvt,
  lastDx,
  lastDy,
  tapDistanceLeft,
  tapDistanceTop,
  moved,
  lastTarget,
  lastDirection,
  pastFirstInvertThresh = false,
  isCircumstantialInvert = false,
  targetMoveDistance,
  // For positioning ghost absolutely
  ghostRelativeParent,
  ghostRelativeParentInitialScroll = [],
  // (left, top)

  _silent = false,
  savedInputChecked = [];

/** @const */
var documentExists = typeof document !== 'undefined',
  PositionGhostAbsolutely = IOS,
  CSSFloatProperty = Edge || IE11OrLess ? 'cssFloat' : 'float',
  // This will not pass for IE9, because IE9 DnD only works on anchors
  supportDraggable = documentExists && !ChromeForAndroid && !IOS && 'draggable' in document.createElement('div'),
  supportCssPointerEvents = function () {
    if (!documentExists) return;
    // false when <= IE11
    if (IE11OrLess) {
      return false;
    }
    var el = document.createElement('x');
    el.style.cssText = 'pointer-events:auto';
    return el.style.pointerEvents === 'auto';
  }(),
  _detectDirection = function _detectDirection(el, options) {
    var elCSS = css(el),
      elWidth = parseInt(elCSS.width) - parseInt(elCSS.paddingLeft) - parseInt(elCSS.paddingRight) - parseInt(elCSS.borderLeftWidth) - parseInt(elCSS.borderRightWidth),
      child1 = getChild(el, 0, options),
      child2 = getChild(el, 1, options),
      firstChildCSS = child1 && css(child1),
      secondChildCSS = child2 && css(child2),
      firstChildWidth = firstChildCSS && parseInt(firstChildCSS.marginLeft) + parseInt(firstChildCSS.marginRight) + getRect(child1).width,
      secondChildWidth = secondChildCSS && parseInt(secondChildCSS.marginLeft) + parseInt(secondChildCSS.marginRight) + getRect(child2).width;
    if (elCSS.display === 'flex') {
      return elCSS.flexDirection === 'column' || elCSS.flexDirection === 'column-reverse' ? 'vertical' : 'horizontal';
    }
    if (elCSS.display === 'grid') {
      return elCSS.gridTemplateColumns.split(' ').length <= 1 ? 'vertical' : 'horizontal';
    }
    if (child1 && firstChildCSS["float"] && firstChildCSS["float"] !== 'none') {
      var touchingSideChild2 = firstChildCSS["float"] === 'left' ? 'left' : 'right';
      return child2 && (secondChildCSS.clear === 'both' || secondChildCSS.clear === touchingSideChild2) ? 'vertical' : 'horizontal';
    }
    return child1 && (firstChildCSS.display === 'block' || firstChildCSS.display === 'flex' || firstChildCSS.display === 'table' || firstChildCSS.display === 'grid' || firstChildWidth >= elWidth && elCSS[CSSFloatProperty] === 'none' || child2 && elCSS[CSSFloatProperty] === 'none' && firstChildWidth + secondChildWidth > elWidth) ? 'vertical' : 'horizontal';
  },
  _dragElInRowColumn = function _dragElInRowColumn(dragRect, targetRect, vertical) {
    var dragElS1Opp = vertical ? dragRect.left : dragRect.top,
      dragElS2Opp = vertical ? dragRect.right : dragRect.bottom,
      dragElOppLength = vertical ? dragRect.width : dragRect.height,
      targetS1Opp = vertical ? targetRect.left : targetRect.top,
      targetS2Opp = vertical ? targetRect.right : targetRect.bottom,
      targetOppLength = vertical ? targetRect.width : targetRect.height;
    return dragElS1Opp === targetS1Opp || dragElS2Opp === targetS2Opp || dragElS1Opp + dragElOppLength / 2 === targetS1Opp + targetOppLength / 2;
  },
  /**
   * Detects first nearest empty sortable to X and Y position using emptyInsertThreshold.
   * @param  {Number} x      X position
   * @param  {Number} y      Y position
   * @return {HTMLElement}   Element of the first found nearest Sortable
   */
  _detectNearestEmptySortable = function _detectNearestEmptySortable(x, y) {
    var ret;
    sortables.some(function (sortable) {
      var threshold = sortable[expando].options.emptyInsertThreshold;
      if (!threshold || lastChild(sortable)) return;
      var rect = getRect(sortable),
        insideHorizontally = x >= rect.left - threshold && x <= rect.right + threshold,
        insideVertically = y >= rect.top - threshold && y <= rect.bottom + threshold;
      if (insideHorizontally && insideVertically) {
        return ret = sortable;
      }
    });
    return ret;
  },
  _prepareGroup = function _prepareGroup(options) {
    function toFn(value, pull) {
      return function (to, from, dragEl, evt) {
        var sameGroup = to.options.group.name && from.options.group.name && to.options.group.name === from.options.group.name;
        if (value == null && (pull || sameGroup)) {
          // Default pull value
          // Default pull and put value if same group
          return true;
        } else if (value == null || value === false) {
          return false;
        } else if (pull && value === 'clone') {
          return value;
        } else if (typeof value === 'function') {
          return toFn(value(to, from, dragEl, evt), pull)(to, from, dragEl, evt);
        } else {
          var otherGroup = (pull ? to : from).options.group.name;
          return value === true || typeof value === 'string' && value === otherGroup || value.join && value.indexOf(otherGroup) > -1;
        }
      };
    }
    var group = {};
    var originalGroup = options.group;
    if (!originalGroup || _typeof(originalGroup) != 'object') {
      originalGroup = {
        name: originalGroup
      };
    }
    group.name = originalGroup.name;
    group.checkPull = toFn(originalGroup.pull, true);
    group.checkPut = toFn(originalGroup.put);
    group.revertClone = originalGroup.revertClone;
    options.group = group;
  },
  _hideGhostForTarget = function _hideGhostForTarget() {
    if (!supportCssPointerEvents && ghostEl) {
      css(ghostEl, 'display', 'none');
    }
  },
  _unhideGhostForTarget = function _unhideGhostForTarget() {
    if (!supportCssPointerEvents && ghostEl) {
      css(ghostEl, 'display', '');
    }
  };

// #1184 fix - Prevent click event on fallback if dragged but item not changed position
if (documentExists && !ChromeForAndroid) {
  document.addEventListener('click', function (evt) {
    if (ignoreNextClick) {
      evt.preventDefault();
      evt.stopPropagation && evt.stopPropagation();
      evt.stopImmediatePropagation && evt.stopImmediatePropagation();
      ignoreNextClick = false;
      return false;
    }
  }, true);
}
var nearestEmptyInsertDetectEvent = function nearestEmptyInsertDetectEvent(evt) {
  if (dragEl) {
    evt = evt.touches ? evt.touches[0] : evt;
    var nearest = _detectNearestEmptySortable(evt.clientX, evt.clientY);
    if (nearest) {
      // Create imitation event
      var event = {};
      for (var i in evt) {
        if (evt.hasOwnProperty(i)) {
          event[i] = evt[i];
        }
      }
      event.target = event.rootEl = nearest;
      event.preventDefault = void 0;
      event.stopPropagation = void 0;
      nearest[expando]._onDragOver(event);
    }
  }
};
var _checkOutsideTargetEl = function _checkOutsideTargetEl(evt) {
  if (dragEl) {
    dragEl.parentNode[expando]._isOutsideThisEl(evt.target);
  }
};

/**
 * @class  Sortable
 * @param  {HTMLElement}  el
 * @param  {Object}       [options]
 */
function Sortable(el, options) {
  if (!(el && el.nodeType && el.nodeType === 1)) {
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(el));
  }
  this.el = el; // root element
  this.options = options = _extends({}, options);

  // Export instance
  el[expando] = this;
  var defaults = {
    group: null,
    sort: true,
    disabled: false,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(el.nodeName) ? '>li' : '>*',
    swapThreshold: 1,
    // percentage; 0 <= x <= 1
    invertSwap: false,
    // invert always
    invertedSwapThreshold: null,
    // will be set to same as swapThreshold if default
    removeCloneOnHide: true,
    direction: function direction() {
      return _detectDirection(el, this.options);
    },
    ghostClass: 'sortable-ghost',
    chosenClass: 'sortable-chosen',
    dragClass: 'sortable-drag',
    ignore: 'a, img',
    filter: null,
    preventOnFilter: true,
    animation: 0,
    easing: null,
    setData: function setData(dataTransfer, dragEl) {
      dataTransfer.setData('Text', dragEl.textContent);
    },
    dropBubble: false,
    dragoverBubble: false,
    dataIdAttr: 'data-id',
    delay: 0,
    delayOnTouchOnly: false,
    touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
    forceFallback: false,
    fallbackClass: 'sortable-fallback',
    fallbackOnBody: false,
    fallbackTolerance: 0,
    fallbackOffset: {
      x: 0,
      y: 0
    },
    // Disabled on Safari: #1571; Enabled on Safari IOS: #2244
    supportPointer: Sortable.supportPointer !== false && 'PointerEvent' in window && (!Safari || IOS),
    emptyInsertThreshold: 5
  };
  PluginManager.initializePlugins(this, el, defaults);

  // Set default options
  for (var name in defaults) {
    !(name in options) && (options[name] = defaults[name]);
  }
  _prepareGroup(options);

  // Bind all private methods
  for (var fn in this) {
    if (fn.charAt(0) === '_' && typeof this[fn] === 'function') {
      this[fn] = this[fn].bind(this);
    }
  }

  // Setup drag mode
  this.nativeDraggable = options.forceFallback ? false : supportDraggable;
  if (this.nativeDraggable) {
    // Touch start threshold cannot be greater than the native dragstart threshold
    this.options.touchStartThreshold = 1;
  }

  // Bind events
  if (options.supportPointer) {
    on(el, 'pointerdown', this._onTapStart);
  } else {
    on(el, 'mousedown', this._onTapStart);
    on(el, 'touchstart', this._onTapStart);
  }
  if (this.nativeDraggable) {
    on(el, 'dragover', this);
    on(el, 'dragenter', this);
  }
  sortables.push(this.el);

  // Restore sorting
  options.store && options.store.get && this.sort(options.store.get(this) || []);

  // Add animation state manager
  _extends(this, AnimationStateManager());
}
Sortable.prototype = /** @lends Sortable.prototype */{
  constructor: Sortable,
  _isOutsideThisEl: function _isOutsideThisEl(target) {
    if (!this.el.contains(target) && target !== this.el) {
      lastTarget = null;
    }
  },
  _getDirection: function _getDirection(evt, target) {
    return typeof this.options.direction === 'function' ? this.options.direction.call(this, evt, target, dragEl) : this.options.direction;
  },
  _onTapStart: function _onTapStart( /** Event|TouchEvent */evt) {
    if (!evt.cancelable) return;
    var _this = this,
      el = this.el,
      options = this.options,
      preventOnFilter = options.preventOnFilter,
      type = evt.type,
      touch = evt.touches && evt.touches[0] || evt.pointerType && evt.pointerType === 'touch' && evt,
      target = (touch || evt).target,
      originalTarget = evt.target.shadowRoot && (evt.path && evt.path[0] || evt.composedPath && evt.composedPath()[0]) || target,
      filter = options.filter;
    _saveInputCheckedState(el);

    // Don't trigger start event when an element is been dragged, otherwise the evt.oldindex always wrong when set option.group.
    if (dragEl) {
      return;
    }
    if (/mousedown|pointerdown/.test(type) && evt.button !== 0 || options.disabled) {
      return; // only left button and enabled
    }

    // cancel dnd if original target is content editable
    if (originalTarget.isContentEditable) {
      return;
    }

    // Safari ignores further event handling after mousedown
    if (!this.nativeDraggable && Safari && target && target.tagName.toUpperCase() === 'SELECT') {
      return;
    }
    target = closest(target, options.draggable, el, false);
    if (target && target.animated) {
      return;
    }
    if (lastDownEl === target) {
      // Ignoring duplicate `down`
      return;
    }

    // Get the index of the dragged element within its parent
    oldIndex = index(target);
    oldDraggableIndex = index(target, options.draggable);

    // Check filter
    if (typeof filter === 'function') {
      if (filter.call(this, evt, target, this)) {
        _dispatchEvent({
          sortable: _this,
          rootEl: originalTarget,
          name: 'filter',
          targetEl: target,
          toEl: el,
          fromEl: el
        });
        pluginEvent('filter', _this, {
          evt: evt
        });
        preventOnFilter && evt.preventDefault();
        return; // cancel dnd
      }
    } else if (filter) {
      filter = filter.split(',').some(function (criteria) {
        criteria = closest(originalTarget, criteria.trim(), el, false);
        if (criteria) {
          _dispatchEvent({
            sortable: _this,
            rootEl: criteria,
            name: 'filter',
            targetEl: target,
            fromEl: el,
            toEl: el
          });
          pluginEvent('filter', _this, {
            evt: evt
          });
          return true;
        }
      });
      if (filter) {
        preventOnFilter && evt.preventDefault();
        return; // cancel dnd
      }
    }
    if (options.handle && !closest(originalTarget, options.handle, el, false)) {
      return;
    }

    // Prepare `dragstart`
    this._prepareDragStart(evt, touch, target);
  },
  _prepareDragStart: function _prepareDragStart( /** Event */evt, /** Touch */touch, /** HTMLElement */target) {
    var _this = this,
      el = _this.el,
      options = _this.options,
      ownerDocument = el.ownerDocument,
      dragStartFn;
    if (target && !dragEl && target.parentNode === el) {
      var dragRect = getRect(target);
      rootEl = el;
      dragEl = target;
      parentEl = dragEl.parentNode;
      nextEl = dragEl.nextSibling;
      lastDownEl = target;
      activeGroup = options.group;
      Sortable.dragged = dragEl;
      tapEvt = {
        target: dragEl,
        clientX: (touch || evt).clientX,
        clientY: (touch || evt).clientY
      };
      tapDistanceLeft = tapEvt.clientX - dragRect.left;
      tapDistanceTop = tapEvt.clientY - dragRect.top;
      this._lastX = (touch || evt).clientX;
      this._lastY = (touch || evt).clientY;
      dragEl.style['will-change'] = 'all';
      dragStartFn = function dragStartFn() {
        pluginEvent('delayEnded', _this, {
          evt: evt
        });
        if (Sortable.eventCanceled) {
          _this._onDrop();
          return;
        }
        // Delayed drag has been triggered
        // we can re-enable the events: touchmove/mousemove
        _this._disableDelayedDragEvents();
        if (!FireFox && _this.nativeDraggable) {
          dragEl.draggable = true;
        }

        // Bind the events: dragstart/dragend
        _this._triggerDragStart(evt, touch);

        // Drag start event
        _dispatchEvent({
          sortable: _this,
          name: 'choose',
          originalEvent: evt
        });

        // Chosen item
        toggleClass(dragEl, options.chosenClass, true);
      };

      // Disable "draggable"
      options.ignore.split(',').forEach(function (criteria) {
        find(dragEl, criteria.trim(), _disableDraggable);
      });
      on(ownerDocument, 'dragover', nearestEmptyInsertDetectEvent);
      on(ownerDocument, 'mousemove', nearestEmptyInsertDetectEvent);
      on(ownerDocument, 'touchmove', nearestEmptyInsertDetectEvent);
      if (options.supportPointer) {
        on(ownerDocument, 'pointerup', _this._onDrop);
        // Native D&D triggers pointercancel
        !this.nativeDraggable && on(ownerDocument, 'pointercancel', _this._onDrop);
      } else {
        on(ownerDocument, 'mouseup', _this._onDrop);
        on(ownerDocument, 'touchend', _this._onDrop);
        on(ownerDocument, 'touchcancel', _this._onDrop);
      }

      // Make dragEl draggable (must be before delay for FireFox)
      if (FireFox && this.nativeDraggable) {
        this.options.touchStartThreshold = 4;
        dragEl.draggable = true;
      }
      pluginEvent('delayStart', this, {
        evt: evt
      });

      // Delay is impossible for native DnD in Edge or IE
      if (options.delay && (!options.delayOnTouchOnly || touch) && (!this.nativeDraggable || !(Edge || IE11OrLess))) {
        if (Sortable.eventCanceled) {
          this._onDrop();
          return;
        }
        // If the user moves the pointer or let go the click or touch
        // before the delay has been reached:
        // disable the delayed drag
        if (options.supportPointer) {
          on(ownerDocument, 'pointerup', _this._disableDelayedDrag);
          on(ownerDocument, 'pointercancel', _this._disableDelayedDrag);
        } else {
          on(ownerDocument, 'mouseup', _this._disableDelayedDrag);
          on(ownerDocument, 'touchend', _this._disableDelayedDrag);
          on(ownerDocument, 'touchcancel', _this._disableDelayedDrag);
        }
        on(ownerDocument, 'mousemove', _this._delayedDragTouchMoveHandler);
        on(ownerDocument, 'touchmove', _this._delayedDragTouchMoveHandler);
        options.supportPointer && on(ownerDocument, 'pointermove', _this._delayedDragTouchMoveHandler);
        _this._dragStartTimer = setTimeout(dragStartFn, options.delay);
      } else {
        dragStartFn();
      }
    }
  },
  _delayedDragTouchMoveHandler: function _delayedDragTouchMoveHandler( /** TouchEvent|PointerEvent **/e) {
    var touch = e.touches ? e.touches[0] : e;
    if (Math.max(Math.abs(touch.clientX - this._lastX), Math.abs(touch.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1))) {
      this._disableDelayedDrag();
    }
  },
  _disableDelayedDrag: function _disableDelayedDrag() {
    dragEl && _disableDraggable(dragEl);
    clearTimeout(this._dragStartTimer);
    this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function _disableDelayedDragEvents() {
    var ownerDocument = this.el.ownerDocument;
    off(ownerDocument, 'mouseup', this._disableDelayedDrag);
    off(ownerDocument, 'touchend', this._disableDelayedDrag);
    off(ownerDocument, 'touchcancel', this._disableDelayedDrag);
    off(ownerDocument, 'pointerup', this._disableDelayedDrag);
    off(ownerDocument, 'pointercancel', this._disableDelayedDrag);
    off(ownerDocument, 'mousemove', this._delayedDragTouchMoveHandler);
    off(ownerDocument, 'touchmove', this._delayedDragTouchMoveHandler);
    off(ownerDocument, 'pointermove', this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function _triggerDragStart( /** Event */evt, /** Touch */touch) {
    touch = touch || evt.pointerType == 'touch' && evt;
    if (!this.nativeDraggable || touch) {
      if (this.options.supportPointer) {
        on(document, 'pointermove', this._onTouchMove);
      } else if (touch) {
        on(document, 'touchmove', this._onTouchMove);
      } else {
        on(document, 'mousemove', this._onTouchMove);
      }
    } else {
      on(dragEl, 'dragend', this);
      on(rootEl, 'dragstart', this._onDragStart);
    }
    try {
      if (document.selection) {
        _nextTick(function () {
          document.selection.empty();
        });
      } else {
        window.getSelection().removeAllRanges();
      }
    } catch (err) {}
  },
  _dragStarted: function _dragStarted(fallback, evt) {
    awaitingDragStarted = false;
    if (rootEl && dragEl) {
      pluginEvent('dragStarted', this, {
        evt: evt
      });
      if (this.nativeDraggable) {
        on(document, 'dragover', _checkOutsideTargetEl);
      }
      var options = this.options;

      // Apply effect
      !fallback && toggleClass(dragEl, options.dragClass, false);
      toggleClass(dragEl, options.ghostClass, true);
      Sortable.active = this;
      fallback && this._appendGhost();

      // Drag start event
      _dispatchEvent({
        sortable: this,
        name: 'start',
        originalEvent: evt
      });
    } else {
      this._nulling();
    }
  },
  _emulateDragOver: function _emulateDragOver() {
    if (touchEvt) {
      this._lastX = touchEvt.clientX;
      this._lastY = touchEvt.clientY;
      _hideGhostForTarget();
      var target = document.elementFromPoint(touchEvt.clientX, touchEvt.clientY);
      var parent = target;
      while (target && target.shadowRoot) {
        target = target.shadowRoot.elementFromPoint(touchEvt.clientX, touchEvt.clientY);
        if (target === parent) break;
        parent = target;
      }
      dragEl.parentNode[expando]._isOutsideThisEl(target);
      if (parent) {
        do {
          if (parent[expando]) {
            var inserted = void 0;
            inserted = parent[expando]._onDragOver({
              clientX: touchEvt.clientX,
              clientY: touchEvt.clientY,
              target: target,
              rootEl: parent
            });
            if (inserted && !this.options.dragoverBubble) {
              break;
            }
          }
          target = parent; // store last element
        }
        /* jshint boss:true */ while (parent = getParentOrHost(parent));
      }
      _unhideGhostForTarget();
    }
  },
  _onTouchMove: function _onTouchMove( /**TouchEvent*/evt) {
    if (tapEvt) {
      var options = this.options,
        fallbackTolerance = options.fallbackTolerance,
        fallbackOffset = options.fallbackOffset,
        touch = evt.touches ? evt.touches[0] : evt,
        ghostMatrix = ghostEl && matrix(ghostEl, true),
        scaleX = ghostEl && ghostMatrix && ghostMatrix.a,
        scaleY = ghostEl && ghostMatrix && ghostMatrix.d,
        relativeScrollOffset = PositionGhostAbsolutely && ghostRelativeParent && getRelativeScrollOffset(ghostRelativeParent),
        dx = (touch.clientX - tapEvt.clientX + fallbackOffset.x) / (scaleX || 1) + (relativeScrollOffset ? relativeScrollOffset[0] - ghostRelativeParentInitialScroll[0] : 0) / (scaleX || 1),
        dy = (touch.clientY - tapEvt.clientY + fallbackOffset.y) / (scaleY || 1) + (relativeScrollOffset ? relativeScrollOffset[1] - ghostRelativeParentInitialScroll[1] : 0) / (scaleY || 1);

      // only set the status to dragging, when we are actually dragging
      if (!Sortable.active && !awaitingDragStarted) {
        if (fallbackTolerance && Math.max(Math.abs(touch.clientX - this._lastX), Math.abs(touch.clientY - this._lastY)) < fallbackTolerance) {
          return;
        }
        this._onDragStart(evt, true);
      }
      if (ghostEl) {
        if (ghostMatrix) {
          ghostMatrix.e += dx - (lastDx || 0);
          ghostMatrix.f += dy - (lastDy || 0);
        } else {
          ghostMatrix = {
            a: 1,
            b: 0,
            c: 0,
            d: 1,
            e: dx,
            f: dy
          };
        }
        var cssMatrix = "matrix(".concat(ghostMatrix.a, ",").concat(ghostMatrix.b, ",").concat(ghostMatrix.c, ",").concat(ghostMatrix.d, ",").concat(ghostMatrix.e, ",").concat(ghostMatrix.f, ")");
        css(ghostEl, 'webkitTransform', cssMatrix);
        css(ghostEl, 'mozTransform', cssMatrix);
        css(ghostEl, 'msTransform', cssMatrix);
        css(ghostEl, 'transform', cssMatrix);
        lastDx = dx;
        lastDy = dy;
        touchEvt = touch;
      }
      evt.cancelable && evt.preventDefault();
    }
  },
  _appendGhost: function _appendGhost() {
    // Bug if using scale(): https://stackoverflow.com/questions/2637058
    // Not being adjusted for
    if (!ghostEl) {
      var container = this.options.fallbackOnBody ? document.body : rootEl,
        rect = getRect(dragEl, true, PositionGhostAbsolutely, true, container),
        options = this.options;

      // Position absolutely
      if (PositionGhostAbsolutely) {
        // Get relatively positioned parent
        ghostRelativeParent = container;
        while (css(ghostRelativeParent, 'position') === 'static' && css(ghostRelativeParent, 'transform') === 'none' && ghostRelativeParent !== document) {
          ghostRelativeParent = ghostRelativeParent.parentNode;
        }
        if (ghostRelativeParent !== document.body && ghostRelativeParent !== document.documentElement) {
          if (ghostRelativeParent === document) ghostRelativeParent = getWindowScrollingElement();
          rect.top += ghostRelativeParent.scrollTop;
          rect.left += ghostRelativeParent.scrollLeft;
        } else {
          ghostRelativeParent = getWindowScrollingElement();
        }
        ghostRelativeParentInitialScroll = getRelativeScrollOffset(ghostRelativeParent);
      }
      ghostEl = dragEl.cloneNode(true);
      toggleClass(ghostEl, options.ghostClass, false);
      toggleClass(ghostEl, options.fallbackClass, true);
      toggleClass(ghostEl, options.dragClass, true);
      css(ghostEl, 'transition', '');
      css(ghostEl, 'transform', '');
      css(ghostEl, 'box-sizing', 'border-box');
      css(ghostEl, 'margin', 0);
      css(ghostEl, 'top', rect.top);
      css(ghostEl, 'left', rect.left);
      css(ghostEl, 'width', rect.width);
      css(ghostEl, 'height', rect.height);
      css(ghostEl, 'opacity', '0.8');
      css(ghostEl, 'position', PositionGhostAbsolutely ? 'absolute' : 'fixed');
      css(ghostEl, 'zIndex', '100000');
      css(ghostEl, 'pointerEvents', 'none');
      Sortable.ghost = ghostEl;
      container.appendChild(ghostEl);

      // Set transform-origin
      css(ghostEl, 'transform-origin', tapDistanceLeft / parseInt(ghostEl.style.width) * 100 + '% ' + tapDistanceTop / parseInt(ghostEl.style.height) * 100 + '%');
    }
  },
  _onDragStart: function _onDragStart( /**Event*/evt, /**boolean*/fallback) {
    var _this = this;
    var dataTransfer = evt.dataTransfer;
    var options = _this.options;
    pluginEvent('dragStart', this, {
      evt: evt
    });
    if (Sortable.eventCanceled) {
      this._onDrop();
      return;
    }
    pluginEvent('setupClone', this);
    if (!Sortable.eventCanceled) {
      cloneEl = clone(dragEl);
      cloneEl.removeAttribute("id");
      cloneEl.draggable = false;
      cloneEl.style['will-change'] = '';
      this._hideClone();
      toggleClass(cloneEl, this.options.chosenClass, false);
      Sortable.clone = cloneEl;
    }

    // #1143: IFrame support workaround
    _this.cloneId = _nextTick(function () {
      pluginEvent('clone', _this);
      if (Sortable.eventCanceled) return;
      if (!_this.options.removeCloneOnHide) {
        rootEl.insertBefore(cloneEl, dragEl);
      }
      _this._hideClone();
      _dispatchEvent({
        sortable: _this,
        name: 'clone'
      });
    });
    !fallback && toggleClass(dragEl, options.dragClass, true);

    // Set proper drop events
    if (fallback) {
      ignoreNextClick = true;
      _this._loopId = setInterval(_this._emulateDragOver, 50);
    } else {
      // Undo what was set in _prepareDragStart before drag started
      off(document, 'mouseup', _this._onDrop);
      off(document, 'touchend', _this._onDrop);
      off(document, 'touchcancel', _this._onDrop);
      if (dataTransfer) {
        dataTransfer.effectAllowed = 'move';
        options.setData && options.setData.call(_this, dataTransfer, dragEl);
      }
      on(document, 'drop', _this);

      // #1276 fix:
      css(dragEl, 'transform', 'translateZ(0)');
    }
    awaitingDragStarted = true;
    _this._dragStartId = _nextTick(_this._dragStarted.bind(_this, fallback, evt));
    on(document, 'selectstart', _this);
    moved = true;
    window.getSelection().removeAllRanges();
    if (Safari) {
      css(document.body, 'user-select', 'none');
    }
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function _onDragOver( /**Event*/evt) {
    var el = this.el,
      target = evt.target,
      dragRect,
      targetRect,
      revert,
      options = this.options,
      group = options.group,
      activeSortable = Sortable.active,
      isOwner = activeGroup === group,
      canSort = options.sort,
      fromSortable = putSortable || activeSortable,
      vertical,
      _this = this,
      completedFired = false;
    if (_silent) return;
    function dragOverEvent(name, extra) {
      pluginEvent(name, _this, _objectSpread2({
        evt: evt,
        isOwner: isOwner,
        axis: vertical ? 'vertical' : 'horizontal',
        revert: revert,
        dragRect: dragRect,
        targetRect: targetRect,
        canSort: canSort,
        fromSortable: fromSortable,
        target: target,
        completed: completed,
        onMove: function onMove(target, after) {
          return _onMove(rootEl, el, dragEl, dragRect, target, getRect(target), evt, after);
        },
        changed: changed
      }, extra));
    }

    // Capture animation state
    function capture() {
      dragOverEvent('dragOverAnimationCapture');
      _this.captureAnimationState();
      if (_this !== fromSortable) {
        fromSortable.captureAnimationState();
      }
    }

    // Return invocation when dragEl is inserted (or completed)
    function completed(insertion) {
      dragOverEvent('dragOverCompleted', {
        insertion: insertion
      });
      if (insertion) {
        // Clones must be hidden before folding animation to capture dragRectAbsolute properly
        if (isOwner) {
          activeSortable._hideClone();
        } else {
          activeSortable._showClone(_this);
        }
        if (_this !== fromSortable) {
          // Set ghost class to new sortable's ghost class
          toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : activeSortable.options.ghostClass, false);
          toggleClass(dragEl, options.ghostClass, true);
        }
        if (putSortable !== _this && _this !== Sortable.active) {
          putSortable = _this;
        } else if (_this === Sortable.active && putSortable) {
          putSortable = null;
        }

        // Animation
        if (fromSortable === _this) {
          _this._ignoreWhileAnimating = target;
        }
        _this.animateAll(function () {
          dragOverEvent('dragOverAnimationComplete');
          _this._ignoreWhileAnimating = null;
        });
        if (_this !== fromSortable) {
          fromSortable.animateAll();
          fromSortable._ignoreWhileAnimating = null;
        }
      }

      // Null lastTarget if it is not inside a previously swapped element
      if (target === dragEl && !dragEl.animated || target === el && !target.animated) {
        lastTarget = null;
      }

      // no bubbling and not fallback
      if (!options.dragoverBubble && !evt.rootEl && target !== document) {
        dragEl.parentNode[expando]._isOutsideThisEl(evt.target);

        // Do not detect for empty insert if already inserted
        !insertion && nearestEmptyInsertDetectEvent(evt);
      }
      !options.dragoverBubble && evt.stopPropagation && evt.stopPropagation();
      return completedFired = true;
    }

    // Call when dragEl has been inserted
    function changed() {
      newIndex = index(dragEl);
      newDraggableIndex = index(dragEl, options.draggable);
      _dispatchEvent({
        sortable: _this,
        name: 'change',
        toEl: el,
        newIndex: newIndex,
        newDraggableIndex: newDraggableIndex,
        originalEvent: evt
      });
    }
    if (evt.preventDefault !== void 0) {
      evt.cancelable && evt.preventDefault();
    }
    target = closest(target, options.draggable, el, true);
    dragOverEvent('dragOver');
    if (Sortable.eventCanceled) return completedFired;
    if (dragEl.contains(evt.target) || target.animated && target.animatingX && target.animatingY || _this._ignoreWhileAnimating === target) {
      return completed(false);
    }
    ignoreNextClick = false;
    if (activeSortable && !options.disabled && (isOwner ? canSort || (revert = parentEl !== rootEl) // Reverting item into the original list
    : putSortable === this || (this.lastPutMode = activeGroup.checkPull(this, activeSortable, dragEl, evt)) && group.checkPut(this, activeSortable, dragEl, evt))) {
      vertical = this._getDirection(evt, target) === 'vertical';
      dragRect = getRect(dragEl);
      dragOverEvent('dragOverValid');
      if (Sortable.eventCanceled) return completedFired;
      if (revert) {
        parentEl = rootEl; // actualization
        capture();
        this._hideClone();
        dragOverEvent('revert');
        if (!Sortable.eventCanceled) {
          if (nextEl) {
            rootEl.insertBefore(dragEl, nextEl);
          } else {
            rootEl.appendChild(dragEl);
          }
        }
        return completed(true);
      }
      var elLastChild = lastChild(el, options.draggable);
      if (!elLastChild || _ghostIsLast(evt, vertical, this) && !elLastChild.animated) {
        // Insert to end of list

        // If already at end of list: Do not insert
        if (elLastChild === dragEl) {
          return completed(false);
        }

        // if there is a last element, it is the target
        if (elLastChild && el === evt.target) {
          target = elLastChild;
        }
        if (target) {
          targetRect = getRect(target);
        }
        if (_onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, !!target) !== false) {
          capture();
          if (elLastChild && elLastChild.nextSibling) {
            // the last draggable element is not the last node
            el.insertBefore(dragEl, elLastChild.nextSibling);
          } else {
            el.appendChild(dragEl);
          }
          parentEl = el; // actualization

          changed();
          return completed(true);
        }
      } else if (elLastChild && _ghostIsFirst(evt, vertical, this)) {
        // Insert to start of list
        var firstChild = getChild(el, 0, options, true);
        if (firstChild === dragEl) {
          return completed(false);
        }
        target = firstChild;
        targetRect = getRect(target);
        if (_onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, false) !== false) {
          capture();
          el.insertBefore(dragEl, firstChild);
          parentEl = el; // actualization

          changed();
          return completed(true);
        }
      } else if (target.parentNode === el) {
        targetRect = getRect(target);
        var direction = 0,
          targetBeforeFirstSwap,
          differentLevel = dragEl.parentNode !== el,
          differentRowCol = !_dragElInRowColumn(dragEl.animated && dragEl.toRect || dragRect, target.animated && target.toRect || targetRect, vertical),
          side1 = vertical ? 'top' : 'left',
          scrolledPastTop = isScrolledPast(target, 'top', 'top') || isScrolledPast(dragEl, 'top', 'top'),
          scrollBefore = scrolledPastTop ? scrolledPastTop.scrollTop : void 0;
        if (lastTarget !== target) {
          targetBeforeFirstSwap = targetRect[side1];
          pastFirstInvertThresh = false;
          isCircumstantialInvert = !differentRowCol && options.invertSwap || differentLevel;
        }
        direction = _getSwapDirection(evt, target, targetRect, vertical, differentRowCol ? 1 : options.swapThreshold, options.invertedSwapThreshold == null ? options.swapThreshold : options.invertedSwapThreshold, isCircumstantialInvert, lastTarget === target);
        var sibling;
        if (direction !== 0) {
          // Check if target is beside dragEl in respective direction (ignoring hidden elements)
          var dragIndex = index(dragEl);
          do {
            dragIndex -= direction;
            sibling = parentEl.children[dragIndex];
          } while (sibling && (css(sibling, 'display') === 'none' || sibling === ghostEl));
        }
        // If dragEl is already beside target: Do not insert
        if (direction === 0 || sibling === target) {
          return completed(false);
        }
        lastTarget = target;
        lastDirection = direction;
        var nextSibling = target.nextElementSibling,
          after = false;
        after = direction === 1;
        var moveVector = _onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, after);
        if (moveVector !== false) {
          if (moveVector === 1 || moveVector === -1) {
            after = moveVector === 1;
          }
          _silent = true;
          setTimeout(_unsilent, 30);
          capture();
          if (after && !nextSibling) {
            el.appendChild(dragEl);
          } else {
            target.parentNode.insertBefore(dragEl, after ? nextSibling : target);
          }

          // Undo chrome's scroll adjustment (has no effect on other browsers)
          if (scrolledPastTop) {
            scrollBy(scrolledPastTop, 0, scrollBefore - scrolledPastTop.scrollTop);
          }
          parentEl = dragEl.parentNode; // actualization

          // must be done before animation
          if (targetBeforeFirstSwap !== undefined && !isCircumstantialInvert) {
            targetMoveDistance = Math.abs(targetBeforeFirstSwap - getRect(target)[side1]);
          }
          changed();
          return completed(true);
        }
      }
      if (el.contains(dragEl)) {
        return completed(false);
      }
    }
    return false;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function _offMoveEvents() {
    off(document, 'mousemove', this._onTouchMove);
    off(document, 'touchmove', this._onTouchMove);
    off(document, 'pointermove', this._onTouchMove);
    off(document, 'dragover', nearestEmptyInsertDetectEvent);
    off(document, 'mousemove', nearestEmptyInsertDetectEvent);
    off(document, 'touchmove', nearestEmptyInsertDetectEvent);
  },
  _offUpEvents: function _offUpEvents() {
    var ownerDocument = this.el.ownerDocument;
    off(ownerDocument, 'mouseup', this._onDrop);
    off(ownerDocument, 'touchend', this._onDrop);
    off(ownerDocument, 'pointerup', this._onDrop);
    off(ownerDocument, 'pointercancel', this._onDrop);
    off(ownerDocument, 'touchcancel', this._onDrop);
    off(document, 'selectstart', this);
  },
  _onDrop: function _onDrop( /**Event*/evt) {
    var el = this.el,
      options = this.options;

    // Get the index of the dragged element within its parent
    newIndex = index(dragEl);
    newDraggableIndex = index(dragEl, options.draggable);
    pluginEvent('drop', this, {
      evt: evt
    });
    parentEl = dragEl && dragEl.parentNode;

    // Get again after plugin event
    newIndex = index(dragEl);
    newDraggableIndex = index(dragEl, options.draggable);
    if (Sortable.eventCanceled) {
      this._nulling();
      return;
    }
    awaitingDragStarted = false;
    isCircumstantialInvert = false;
    pastFirstInvertThresh = false;
    clearInterval(this._loopId);
    clearTimeout(this._dragStartTimer);
    _cancelNextTick(this.cloneId);
    _cancelNextTick(this._dragStartId);

    // Unbind events
    if (this.nativeDraggable) {
      off(document, 'drop', this);
      off(el, 'dragstart', this._onDragStart);
    }
    this._offMoveEvents();
    this._offUpEvents();
    if (Safari) {
      css(document.body, 'user-select', '');
    }
    css(dragEl, 'transform', '');
    if (evt) {
      if (moved) {
        evt.cancelable && evt.preventDefault();
        !options.dropBubble && evt.stopPropagation();
      }
      ghostEl && ghostEl.parentNode && ghostEl.parentNode.removeChild(ghostEl);
      if (rootEl === parentEl || putSortable && putSortable.lastPutMode !== 'clone') {
        // Remove clone(s)
        cloneEl && cloneEl.parentNode && cloneEl.parentNode.removeChild(cloneEl);
      }
      if (dragEl) {
        if (this.nativeDraggable) {
          off(dragEl, 'dragend', this);
        }
        _disableDraggable(dragEl);
        dragEl.style['will-change'] = '';

        // Remove classes
        // ghostClass is added in dragStarted
        if (moved && !awaitingDragStarted) {
          toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : this.options.ghostClass, false);
        }
        toggleClass(dragEl, this.options.chosenClass, false);

        // Drag stop event
        _dispatchEvent({
          sortable: this,
          name: 'unchoose',
          toEl: parentEl,
          newIndex: null,
          newDraggableIndex: null,
          originalEvent: evt
        });
        if (rootEl !== parentEl) {
          if (newIndex >= 0) {
            // Add event
            _dispatchEvent({
              rootEl: parentEl,
              name: 'add',
              toEl: parentEl,
              fromEl: rootEl,
              originalEvent: evt
            });

            // Remove event
            _dispatchEvent({
              sortable: this,
              name: 'remove',
              toEl: parentEl,
              originalEvent: evt
            });

            // drag from one list and drop into another
            _dispatchEvent({
              rootEl: parentEl,
              name: 'sort',
              toEl: parentEl,
              fromEl: rootEl,
              originalEvent: evt
            });
            _dispatchEvent({
              sortable: this,
              name: 'sort',
              toEl: parentEl,
              originalEvent: evt
            });
          }
          putSortable && putSortable.save();
        } else {
          if (newIndex !== oldIndex) {
            if (newIndex >= 0) {
              // drag & drop within the same list
              _dispatchEvent({
                sortable: this,
                name: 'update',
                toEl: parentEl,
                originalEvent: evt
              });
              _dispatchEvent({
                sortable: this,
                name: 'sort',
                toEl: parentEl,
                originalEvent: evt
              });
            }
          }
        }
        if (Sortable.active) {
          /* jshint eqnull:true */
          if (newIndex == null || newIndex === -1) {
            newIndex = oldIndex;
            newDraggableIndex = oldDraggableIndex;
          }
          _dispatchEvent({
            sortable: this,
            name: 'end',
            toEl: parentEl,
            originalEvent: evt
          });

          // Save sorting
          this.save();
        }
      }
    }
    this._nulling();
  },
  _nulling: function _nulling() {
    pluginEvent('nulling', this);
    rootEl = dragEl = parentEl = ghostEl = nextEl = cloneEl = lastDownEl = cloneHidden = tapEvt = touchEvt = moved = newIndex = newDraggableIndex = oldIndex = oldDraggableIndex = lastTarget = lastDirection = putSortable = activeGroup = Sortable.dragged = Sortable.ghost = Sortable.clone = Sortable.active = null;
    var el = this.el;
    savedInputChecked.forEach(function (checkEl) {
      if (el.contains(checkEl)) {
        checkEl.checked = true;
      }
    });
    savedInputChecked.length = lastDx = lastDy = 0;
  },
  handleEvent: function handleEvent( /**Event*/evt) {
    switch (evt.type) {
      case 'drop':
      case 'dragend':
        this._onDrop(evt);
        break;
      case 'dragenter':
      case 'dragover':
        if (dragEl) {
          this._onDragOver(evt);
          _globalDragOver(evt);
        }
        break;
      case 'selectstart':
        evt.preventDefault();
        break;
    }
  },
  /**
   * Serializes the item into an array of string.
   * @returns {String[]}
   */
  toArray: function toArray() {
    var order = [],
      el,
      children = this.el.children,
      i = 0,
      n = children.length,
      options = this.options;
    for (; i < n; i++) {
      el = children[i];
      if (closest(el, options.draggable, this.el, false)) {
        order.push(el.getAttribute(options.dataIdAttr) || _generateId(el));
      }
    }
    return order;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function sort(order, useAnimation) {
    var items = {},
      rootEl = this.el;
    this.toArray().forEach(function (id, i) {
      var el = rootEl.children[i];
      if (closest(el, this.options.draggable, rootEl, false)) {
        items[id] = el;
      }
    }, this);
    useAnimation && this.captureAnimationState();
    order.forEach(function (id) {
      if (items[id]) {
        rootEl.removeChild(items[id]);
        rootEl.appendChild(items[id]);
      }
    });
    useAnimation && this.animateAll();
  },
  /**
   * Save the current sorting
   */
  save: function save() {
    var store = this.options.store;
    store && store.set && store.set(this);
  },
  /**
   * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
   * @param   {HTMLElement}  el
   * @param   {String}       [selector]  default: `options.draggable`
   * @returns {HTMLElement|null}
   */
  closest: function closest$1(el, selector) {
    return closest(el, selector || this.options.draggable, this.el, false);
  },
  /**
   * Set/get option
   * @param   {string} name
   * @param   {*}      [value]
   * @returns {*}
   */
  option: function option(name, value) {
    var options = this.options;
    if (value === void 0) {
      return options[name];
    } else {
      var modifiedValue = PluginManager.modifyOption(this, name, value);
      if (typeof modifiedValue !== 'undefined') {
        options[name] = modifiedValue;
      } else {
        options[name] = value;
      }
      if (name === 'group') {
        _prepareGroup(options);
      }
    }
  },
  /**
   * Destroy
   */
  destroy: function destroy() {
    pluginEvent('destroy', this);
    var el = this.el;
    el[expando] = null;
    off(el, 'mousedown', this._onTapStart);
    off(el, 'touchstart', this._onTapStart);
    off(el, 'pointerdown', this._onTapStart);
    if (this.nativeDraggable) {
      off(el, 'dragover', this);
      off(el, 'dragenter', this);
    }
    // Remove draggable attributes
    Array.prototype.forEach.call(el.querySelectorAll('[draggable]'), function (el) {
      el.removeAttribute('draggable');
    });
    this._onDrop();
    this._disableDelayedDragEvents();
    sortables.splice(sortables.indexOf(this.el), 1);
    this.el = el = null;
  },
  _hideClone: function _hideClone() {
    if (!cloneHidden) {
      pluginEvent('hideClone', this);
      if (Sortable.eventCanceled) return;
      css(cloneEl, 'display', 'none');
      if (this.options.removeCloneOnHide && cloneEl.parentNode) {
        cloneEl.parentNode.removeChild(cloneEl);
      }
      cloneHidden = true;
    }
  },
  _showClone: function _showClone(putSortable) {
    if (putSortable.lastPutMode !== 'clone') {
      this._hideClone();
      return;
    }
    if (cloneHidden) {
      pluginEvent('showClone', this);
      if (Sortable.eventCanceled) return;

      // show clone at dragEl or original position
      if (dragEl.parentNode == rootEl && !this.options.group.revertClone) {
        rootEl.insertBefore(cloneEl, dragEl);
      } else if (nextEl) {
        rootEl.insertBefore(cloneEl, nextEl);
      } else {
        rootEl.appendChild(cloneEl);
      }
      if (this.options.group.revertClone) {
        this.animate(dragEl, cloneEl);
      }
      css(cloneEl, 'display', '');
      cloneHidden = false;
    }
  }
};
function _globalDragOver( /**Event*/evt) {
  if (evt.dataTransfer) {
    evt.dataTransfer.dropEffect = 'move';
  }
  evt.cancelable && evt.preventDefault();
}
function _onMove(fromEl, toEl, dragEl, dragRect, targetEl, targetRect, originalEvent, willInsertAfter) {
  var evt,
    sortable = fromEl[expando],
    onMoveFn = sortable.options.onMove,
    retVal;
  // Support for new CustomEvent feature
  if (window.CustomEvent && !IE11OrLess && !Edge) {
    evt = new CustomEvent('move', {
      bubbles: true,
      cancelable: true
    });
  } else {
    evt = document.createEvent('Event');
    evt.initEvent('move', true, true);
  }
  evt.to = toEl;
  evt.from = fromEl;
  evt.dragged = dragEl;
  evt.draggedRect = dragRect;
  evt.related = targetEl || toEl;
  evt.relatedRect = targetRect || getRect(toEl);
  evt.willInsertAfter = willInsertAfter;
  evt.originalEvent = originalEvent;
  fromEl.dispatchEvent(evt);
  if (onMoveFn) {
    retVal = onMoveFn.call(sortable, evt, originalEvent);
  }
  return retVal;
}
function _disableDraggable(el) {
  el.draggable = false;
}
function _unsilent() {
  _silent = false;
}
function _ghostIsFirst(evt, vertical, sortable) {
  var firstElRect = getRect(getChild(sortable.el, 0, sortable.options, true));
  var childContainingRect = getChildContainingRectFromElement(sortable.el, sortable.options, ghostEl);
  var spacer = 10;
  return vertical ? evt.clientX < childContainingRect.left - spacer || evt.clientY < firstElRect.top && evt.clientX < firstElRect.right : evt.clientY < childContainingRect.top - spacer || evt.clientY < firstElRect.bottom && evt.clientX < firstElRect.left;
}
function _ghostIsLast(evt, vertical, sortable) {
  var lastElRect = getRect(lastChild(sortable.el, sortable.options.draggable));
  var childContainingRect = getChildContainingRectFromElement(sortable.el, sortable.options, ghostEl);
  var spacer = 10;
  return vertical ? evt.clientX > childContainingRect.right + spacer || evt.clientY > lastElRect.bottom && evt.clientX > lastElRect.left : evt.clientY > childContainingRect.bottom + spacer || evt.clientX > lastElRect.right && evt.clientY > lastElRect.top;
}
function _getSwapDirection(evt, target, targetRect, vertical, swapThreshold, invertedSwapThreshold, invertSwap, isLastTarget) {
  var mouseOnAxis = vertical ? evt.clientY : evt.clientX,
    targetLength = vertical ? targetRect.height : targetRect.width,
    targetS1 = vertical ? targetRect.top : targetRect.left,
    targetS2 = vertical ? targetRect.bottom : targetRect.right,
    invert = false;
  if (!invertSwap) {
    // Never invert or create dragEl shadow when target movemenet causes mouse to move past the end of regular swapThreshold
    if (isLastTarget && targetMoveDistance < targetLength * swapThreshold) {
      // multiplied only by swapThreshold because mouse will already be inside target by (1 - threshold) * targetLength / 2
      // check if past first invert threshold on side opposite of lastDirection
      if (!pastFirstInvertThresh && (lastDirection === 1 ? mouseOnAxis > targetS1 + targetLength * invertedSwapThreshold / 2 : mouseOnAxis < targetS2 - targetLength * invertedSwapThreshold / 2)) {
        // past first invert threshold, do not restrict inverted threshold to dragEl shadow
        pastFirstInvertThresh = true;
      }
      if (!pastFirstInvertThresh) {
        // dragEl shadow (target move distance shadow)
        if (lastDirection === 1 ? mouseOnAxis < targetS1 + targetMoveDistance // over dragEl shadow
        : mouseOnAxis > targetS2 - targetMoveDistance) {
          return -lastDirection;
        }
      } else {
        invert = true;
      }
    } else {
      // Regular
      if (mouseOnAxis > targetS1 + targetLength * (1 - swapThreshold) / 2 && mouseOnAxis < targetS2 - targetLength * (1 - swapThreshold) / 2) {
        return _getInsertDirection(target);
      }
    }
  }
  invert = invert || invertSwap;
  if (invert) {
    // Invert of regular
    if (mouseOnAxis < targetS1 + targetLength * invertedSwapThreshold / 2 || mouseOnAxis > targetS2 - targetLength * invertedSwapThreshold / 2) {
      return mouseOnAxis > targetS1 + targetLength / 2 ? 1 : -1;
    }
  }
  return 0;
}

/**
 * Gets the direction dragEl must be swapped relative to target in order to make it
 * seem that dragEl has been "inserted" into that element's position
 * @param  {HTMLElement} target       The target whose position dragEl is being inserted at
 * @return {Number}                   Direction dragEl must be swapped
 */
function _getInsertDirection(target) {
  if (index(dragEl) < index(target)) {
    return 1;
  } else {
    return -1;
  }
}

/**
 * Generate id
 * @param   {HTMLElement} el
 * @returns {String}
 * @private
 */
function _generateId(el) {
  var str = el.tagName + el.className + el.src + el.href + el.textContent,
    i = str.length,
    sum = 0;
  while (i--) {
    sum += str.charCodeAt(i);
  }
  return sum.toString(36);
}
function _saveInputCheckedState(root) {
  savedInputChecked.length = 0;
  var inputs = root.getElementsByTagName('input');
  var idx = inputs.length;
  while (idx--) {
    var el = inputs[idx];
    el.checked && savedInputChecked.push(el);
  }
}
function _nextTick(fn) {
  return setTimeout(fn, 0);
}
function _cancelNextTick(id) {
  return clearTimeout(id);
}

// Fixed #973:
if (documentExists) {
  on(document, 'touchmove', function (evt) {
    if ((Sortable.active || awaitingDragStarted) && evt.cancelable) {
      evt.preventDefault();
    }
  });
}

// Export utils
Sortable.utils = {
  on: on,
  off: off,
  css: css,
  find: find,
  is: function is(el, selector) {
    return !!closest(el, selector, el, false);
  },
  extend: extend,
  throttle: throttle,
  closest: closest,
  toggleClass: toggleClass,
  clone: clone,
  index: index,
  nextTick: _nextTick,
  cancelNextTick: _cancelNextTick,
  detectDirection: _detectDirection,
  getChild: getChild,
  expando: expando
};

/**
 * Get the Sortable instance of an element
 * @param  {HTMLElement} element The element
 * @return {Sortable|undefined}         The instance of Sortable
 */
Sortable.get = function (element) {
  return element[expando];
};

/**
 * Mount a plugin to Sortable
 * @param  {...SortablePlugin|SortablePlugin[]} plugins       Plugins being mounted
 */
Sortable.mount = function () {
  for (var _len = arguments.length, plugins = new Array(_len), _key = 0; _key < _len; _key++) {
    plugins[_key] = arguments[_key];
  }
  if (plugins[0].constructor === Array) plugins = plugins[0];
  plugins.forEach(function (plugin) {
    if (!plugin.prototype || !plugin.prototype.constructor) {
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(plugin));
    }
    if (plugin.utils) Sortable.utils = _objectSpread2(_objectSpread2({}, Sortable.utils), plugin.utils);
    PluginManager.mount(plugin);
  });
};

/**
 * Create sortable instance
 * @param {HTMLElement}  el
 * @param {Object}      [options]
 */
Sortable.create = function (el, options) {
  return new Sortable(el, options);
};

// Export
Sortable.version = version;

var autoScrolls = [],
  scrollEl,
  scrollRootEl,
  scrolling = false,
  lastAutoScrollX,
  lastAutoScrollY,
  touchEvt$1,
  pointerElemChangedInterval;
function AutoScrollPlugin() {
  function AutoScroll() {
    this.defaults = {
      scroll: true,
      forceAutoScrollFallback: false,
      scrollSensitivity: 30,
      scrollSpeed: 10,
      bubbleScroll: true
    };

    // Bind all private methods
    for (var fn in this) {
      if (fn.charAt(0) === '_' && typeof this[fn] === 'function') {
        this[fn] = this[fn].bind(this);
      }
    }
  }
  AutoScroll.prototype = {
    dragStarted: function dragStarted(_ref) {
      var originalEvent = _ref.originalEvent;
      if (this.sortable.nativeDraggable) {
        on(document, 'dragover', this._handleAutoScroll);
      } else {
        if (this.options.supportPointer) {
          on(document, 'pointermove', this._handleFallbackAutoScroll);
        } else if (originalEvent.touches) {
          on(document, 'touchmove', this._handleFallbackAutoScroll);
        } else {
          on(document, 'mousemove', this._handleFallbackAutoScroll);
        }
      }
    },
    dragOverCompleted: function dragOverCompleted(_ref2) {
      var originalEvent = _ref2.originalEvent;
      // For when bubbling is canceled and using fallback (fallback 'touchmove' always reached)
      if (!this.options.dragOverBubble && !originalEvent.rootEl) {
        this._handleAutoScroll(originalEvent);
      }
    },
    drop: function drop() {
      if (this.sortable.nativeDraggable) {
        off(document, 'dragover', this._handleAutoScroll);
      } else {
        off(document, 'pointermove', this._handleFallbackAutoScroll);
        off(document, 'touchmove', this._handleFallbackAutoScroll);
        off(document, 'mousemove', this._handleFallbackAutoScroll);
      }
      clearPointerElemChangedInterval();
      clearAutoScrolls();
      cancelThrottle();
    },
    nulling: function nulling() {
      touchEvt$1 = scrollRootEl = scrollEl = scrolling = pointerElemChangedInterval = lastAutoScrollX = lastAutoScrollY = null;
      autoScrolls.length = 0;
    },
    _handleFallbackAutoScroll: function _handleFallbackAutoScroll(evt) {
      this._handleAutoScroll(evt, true);
    },
    _handleAutoScroll: function _handleAutoScroll(evt, fallback) {
      var _this = this;
      var x = (evt.touches ? evt.touches[0] : evt).clientX,
        y = (evt.touches ? evt.touches[0] : evt).clientY,
        elem = document.elementFromPoint(x, y);
      touchEvt$1 = evt;

      // IE does not seem to have native autoscroll,
      // Edge's autoscroll seems too conditional,
      // MACOS Safari does not have autoscroll,
      // Firefox and Chrome are good
      if (fallback || this.options.forceAutoScrollFallback || Edge || IE11OrLess || Safari) {
        autoScroll(evt, this.options, elem, fallback);

        // Listener for pointer element change
        var ogElemScroller = getParentAutoScrollElement(elem, true);
        if (scrolling && (!pointerElemChangedInterval || x !== lastAutoScrollX || y !== lastAutoScrollY)) {
          pointerElemChangedInterval && clearPointerElemChangedInterval();
          // Detect for pointer elem change, emulating native DnD behaviour
          pointerElemChangedInterval = setInterval(function () {
            var newElem = getParentAutoScrollElement(document.elementFromPoint(x, y), true);
            if (newElem !== ogElemScroller) {
              ogElemScroller = newElem;
              clearAutoScrolls();
            }
            autoScroll(evt, _this.options, newElem, fallback);
          }, 10);
          lastAutoScrollX = x;
          lastAutoScrollY = y;
        }
      } else {
        // if DnD is enabled (and browser has good autoscrolling), first autoscroll will already scroll, so get parent autoscroll of first autoscroll
        if (!this.options.bubbleScroll || getParentAutoScrollElement(elem, true) === getWindowScrollingElement()) {
          clearAutoScrolls();
          return;
        }
        autoScroll(evt, this.options, getParentAutoScrollElement(elem, false), false);
      }
    }
  };
  return _extends(AutoScroll, {
    pluginName: 'scroll',
    initializeByDefault: true
  });
}
function clearAutoScrolls() {
  autoScrolls.forEach(function (autoScroll) {
    clearInterval(autoScroll.pid);
  });
  autoScrolls = [];
}
function clearPointerElemChangedInterval() {
  clearInterval(pointerElemChangedInterval);
}
var autoScroll = throttle(function (evt, options, rootEl, isFallback) {
  // Bug: https://bugzilla.mozilla.org/show_bug.cgi?id=505521
  if (!options.scroll) return;
  var x = (evt.touches ? evt.touches[0] : evt).clientX,
    y = (evt.touches ? evt.touches[0] : evt).clientY,
    sens = options.scrollSensitivity,
    speed = options.scrollSpeed,
    winScroller = getWindowScrollingElement();
  var scrollThisInstance = false,
    scrollCustomFn;

  // New scroll root, set scrollEl
  if (scrollRootEl !== rootEl) {
    scrollRootEl = rootEl;
    clearAutoScrolls();
    scrollEl = options.scroll;
    scrollCustomFn = options.scrollFn;
    if (scrollEl === true) {
      scrollEl = getParentAutoScrollElement(rootEl, true);
    }
  }
  var layersOut = 0;
  var currentParent = scrollEl;
  do {
    var el = currentParent,
      rect = getRect(el),
      top = rect.top,
      bottom = rect.bottom,
      left = rect.left,
      right = rect.right,
      width = rect.width,
      height = rect.height,
      canScrollX = void 0,
      canScrollY = void 0,
      scrollWidth = el.scrollWidth,
      scrollHeight = el.scrollHeight,
      elCSS = css(el),
      scrollPosX = el.scrollLeft,
      scrollPosY = el.scrollTop;
    if (el === winScroller) {
      canScrollX = width < scrollWidth && (elCSS.overflowX === 'auto' || elCSS.overflowX === 'scroll' || elCSS.overflowX === 'visible');
      canScrollY = height < scrollHeight && (elCSS.overflowY === 'auto' || elCSS.overflowY === 'scroll' || elCSS.overflowY === 'visible');
    } else {
      canScrollX = width < scrollWidth && (elCSS.overflowX === 'auto' || elCSS.overflowX === 'scroll');
      canScrollY = height < scrollHeight && (elCSS.overflowY === 'auto' || elCSS.overflowY === 'scroll');
    }
    var vx = canScrollX && (Math.abs(right - x) <= sens && scrollPosX + width < scrollWidth) - (Math.abs(left - x) <= sens && !!scrollPosX);
    var vy = canScrollY && (Math.abs(bottom - y) <= sens && scrollPosY + height < scrollHeight) - (Math.abs(top - y) <= sens && !!scrollPosY);
    if (!autoScrolls[layersOut]) {
      for (var i = 0; i <= layersOut; i++) {
        if (!autoScrolls[i]) {
          autoScrolls[i] = {};
        }
      }
    }
    if (autoScrolls[layersOut].vx != vx || autoScrolls[layersOut].vy != vy || autoScrolls[layersOut].el !== el) {
      autoScrolls[layersOut].el = el;
      autoScrolls[layersOut].vx = vx;
      autoScrolls[layersOut].vy = vy;
      clearInterval(autoScrolls[layersOut].pid);
      if (vx != 0 || vy != 0) {
        scrollThisInstance = true;
        /* jshint loopfunc:true */
        autoScrolls[layersOut].pid = setInterval(function () {
          // emulate drag over during autoscroll (fallback), emulating native DnD behaviour
          if (isFallback && this.layer === 0) {
            Sortable.active._onTouchMove(touchEvt$1); // To move ghost if it is positioned absolutely
          }
          var scrollOffsetY = autoScrolls[this.layer].vy ? autoScrolls[this.layer].vy * speed : 0;
          var scrollOffsetX = autoScrolls[this.layer].vx ? autoScrolls[this.layer].vx * speed : 0;
          if (typeof scrollCustomFn === 'function') {
            if (scrollCustomFn.call(Sortable.dragged.parentNode[expando], scrollOffsetX, scrollOffsetY, evt, touchEvt$1, autoScrolls[this.layer].el) !== 'continue') {
              return;
            }
          }
          scrollBy(autoScrolls[this.layer].el, scrollOffsetX, scrollOffsetY);
        }.bind({
          layer: layersOut
        }), 24);
      }
    }
    layersOut++;
  } while (options.bubbleScroll && currentParent !== winScroller && (currentParent = getParentAutoScrollElement(currentParent, false)));
  scrolling = scrollThisInstance; // in case another function catches scrolling as false in between when it is not
}, 30);

var drop = function drop(_ref) {
  var originalEvent = _ref.originalEvent,
    putSortable = _ref.putSortable,
    dragEl = _ref.dragEl,
    activeSortable = _ref.activeSortable,
    dispatchSortableEvent = _ref.dispatchSortableEvent,
    hideGhostForTarget = _ref.hideGhostForTarget,
    unhideGhostForTarget = _ref.unhideGhostForTarget;
  if (!originalEvent) return;
  var toSortable = putSortable || activeSortable;
  hideGhostForTarget();
  var touch = originalEvent.changedTouches && originalEvent.changedTouches.length ? originalEvent.changedTouches[0] : originalEvent;
  var target = document.elementFromPoint(touch.clientX, touch.clientY);
  unhideGhostForTarget();
  if (toSortable && !toSortable.el.contains(target)) {
    dispatchSortableEvent('spill');
    this.onSpill({
      dragEl: dragEl,
      putSortable: putSortable
    });
  }
};
function Revert() {}
Revert.prototype = {
  startIndex: null,
  dragStart: function dragStart(_ref2) {
    var oldDraggableIndex = _ref2.oldDraggableIndex;
    this.startIndex = oldDraggableIndex;
  },
  onSpill: function onSpill(_ref3) {
    var dragEl = _ref3.dragEl,
      putSortable = _ref3.putSortable;
    this.sortable.captureAnimationState();
    if (putSortable) {
      putSortable.captureAnimationState();
    }
    var nextSibling = getChild(this.sortable.el, this.startIndex, this.options);
    if (nextSibling) {
      this.sortable.el.insertBefore(dragEl, nextSibling);
    } else {
      this.sortable.el.appendChild(dragEl);
    }
    this.sortable.animateAll();
    if (putSortable) {
      putSortable.animateAll();
    }
  },
  drop: drop
};
_extends(Revert, {
  pluginName: 'revertOnSpill'
});
function Remove() {}
Remove.prototype = {
  onSpill: function onSpill(_ref4) {
    var dragEl = _ref4.dragEl,
      putSortable = _ref4.putSortable;
    var parentSortable = putSortable || this.sortable;
    parentSortable.captureAnimationState();
    dragEl.parentNode && dragEl.parentNode.removeChild(dragEl);
    parentSortable.animateAll();
  },
  drop: drop
};
_extends(Remove, {
  pluginName: 'removeOnSpill'
});

Sortable.mount(new AutoScrollPlugin());
Sortable.mount(Remove, Revert);

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ad-page fp-page",
  "data-page-archetype": "A21"
};
const _hoisted_2 = {
  class: "ad-kpi",
  "aria-label": "分配与关联指标条"
};
const _hoisted_3 = { class: "ad-kpi-main" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "ad-chip-label" };
const _hoisted_6 = { class: "ad-chip-value" };
const _hoisted_7 = { class: "ad-meta" };
const _hoisted_8 = { class: "ad-meta" };
const _hoisted_9 = { class: "ad-meta" };
const _hoisted_10 = { class: "ad-meta" };
const _hoisted_11 = { class: "ad-asof" };
const _hoisted_12 = ["disabled"];
const _hoisted_13 = { class: "ad-kpi-chart" };
const _hoisted_14 = { class: "ad-chart-title" };
const _hoisted_15 = { class: "ad-desk" };
const _hoisted_16 = {
  class: "ad-col ad-col--quote",
  "aria-label": "生效报价来源队列"
};
const _hoisted_17 = { class: "ad-col-head" };
const _hoisted_18 = {
  key: 0,
  class: "ad-state"
};
const _hoisted_19 = {
  key: 1,
  class: "ad-state ad-state--error"
};
const _hoisted_20 = {
  key: 2,
  class: "ad-state ad-state--empty"
};
const _hoisted_21 = {
  key: 3,
  class: "ad-quote-list",
  role: "listbox"
};
const _hoisted_22 = ["aria-selected", "onClick"];
const _hoisted_23 = { class: "ad-quote-top" };
const _hoisted_24 = { class: "ad-quote-no" };
const _hoisted_25 = { class: "ad-quote-mid" };
const _hoisted_26 = { class: "ad-quote-foot" };
const _hoisted_27 = { class: "ad-quote-amt" };
const _hoisted_28 = { class: "ad-col-foot" };
const _hoisted_29 = { class: "ad-total" };
const _hoisted_30 = {
  class: "ad-col ad-col--tree",
  "aria-label": "客户与供货分配单"
};
const _hoisted_31 = { class: "ad-col-head ad-tree-head" };
const _hoisted_32 = { class: "ad-tree-title" };
const _hoisted_33 = ["disabled"];
const _hoisted_34 = { class: "ad-col-body" };
const _hoisted_35 = {
  key: 0,
  class: "ad-state"
};
const _hoisted_36 = {
  key: 1,
  class: "ad-state ad-state--empty"
};
const _hoisted_37 = {
  key: 2,
  class: "ad-tree",
  role: "tree"
};
const _hoisted_38 = ["onClick"];
const _hoisted_39 = { class: "ad-cust-name" };
const _hoisted_40 = { class: "ad-cust-count" };
const _hoisted_41 = { class: "ad-cust-sub" };
const _hoisted_42 = {
  key: 0,
  class: "ad-alloc-list"
};
const _hoisted_43 = {
  key: 0,
  class: "ad-alloc-empty"
};
const _hoisted_44 = ["onClick"];
const _hoisted_45 = ["onClick"];
const _hoisted_46 = { class: "ad-alloc-top" };
const _hoisted_47 = { class: "ad-alloc-no" };
const _hoisted_48 = { class: "ad-alloc-bar" };
const _hoisted_49 = { class: "ad-bar" };
const _hoisted_50 = { class: "ad-alloc-foot" };
const _hoisted_51 = {
  class: "ad-col ad-col--pool",
  "aria-label": "商品资源格与投放区"
};
const _hoisted_52 = { class: "ad-col-head ad-pool-head" };
const _hoisted_53 = { class: "ad-pool-title" };
const _hoisted_54 = { key: 0 };
const _hoisted_55 = { key: 1 };
const _hoisted_56 = ["disabled"];
const _hoisted_57 = { class: "ad-col-body" };
const _hoisted_58 = {
  key: 0,
  class: "ad-state"
};
const _hoisted_59 = {
  key: 1,
  class: "ad-state ad-state--empty"
};
const _hoisted_60 = ["data-prod", "draggable", "title", "onClick"];
const _hoisted_61 = { class: "ad-cell-name" };
const _hoisted_62 = { class: "ad-cell-code" };
const _hoisted_63 = { class: "ad-cell-tag" };
const _hoisted_64 = { class: "ad-col-foot ad-bound-foot" };
const _hoisted_65 = ["disabled"];
const _hoisted_66 = { class: "ad-fail" };
const _hoisted_67 = { class: "ad-fail-rule" };
const _hoisted_68 = { class: "ad-fail-line" };
const _hoisted_69 = { class: "ad-fail-line" };
const _hoisted_70 = { class: "ad-over" };
const _hoisted_71 = { class: "ad-fail-text" };
const _hoisted_72 = { class: "ad-form" };
const _hoisted_73 = { class: "ad-field" };
const _hoisted_74 = { class: "ad-field" };
const _hoisted_75 = { class: "ad-field" };
const _hoisted_76 = { class: "ad-field" };
const _hoisted_77 = {
  key: 0,
  class: "ad-form-error"
};
const _hoisted_78 = ["disabled"];
const _hoisted_79 = {
  key: 0,
  class: "ad-state ad-state--empty"
};
const _hoisted_80 = {
  key: 1,
  class: "ad-bound-list"
};

// --- Browser Console & Prototype Safeguards ---
const URL_KPI = '/api/lc/data-service/allocdrag_kpi';
const URL_QUOTES = '/api/lc/data-service/allocdrag_quotes';
const URL_CUSTOMERS = '/api/lc/data-service/allocdrag_customers';
const URL_ALLOCS = '/api/lc/data-service/allocdrag_allocs';
const URL_PRODUCTS = '/api/lc/data-service/allocdrag_products';
const URL_BIND = '/lowCode/data/relations/bind';
const URL_ALLOC_CREATE = '/lowCode/data/lc_customer_alloc_jxc';

const ST_WAIT = '390602147672231936';
const ST_ACTIVE = '390602147705786368';

const pageSize = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const echarts = window.__HC_ECHART__ || window.echarts;
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const kpi = ref({});
const quotes = ref([]);
const customers = ref([]);
const allocs = ref([]);
const products = ref([]);
const loading = ref(true);
const error = ref('');
const binding = ref(false);
const submitting = ref(false);

const levelTab = ref('');
const keyword = ref('');
const page = ref(1);
const statusFilter = ref('');
const selectedQuoteId = ref(null);
const selectedCustomerId = ref(null);
const selectedAllocId = ref(null);
const selectedProductId = ref(null);
const expandedIds = ref([]);
const dropActive = ref(false);

const failOpen = ref(false);
const failInfo = ref({ rule: '', expect: '', actual: '', text: '' });
const createOpen = ref(false);
const createError = ref('');
const createForm = ref({ alloc_no: '', customer_id: '', customer_name: '', credit_quota: '', effect_date: today() });
const boundOpen = ref(false);

const chartEl = ref(null);
const gridEl = ref(null);
const dropEl = ref(null);
let chart = null;
let sortGrid = null;
let sortDrop = null;

const LEVELS = ['一级价', '二级价', '三级价', '四级价', '五级价'];

function today () {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + m + '-' + day
}
function money (v) {
  const n = Number(v || 0);
  return n.toLocaleString('zh-CN', { maximumFractionDigits: 0 })
}
function pct (v) {
  return Number(v || 0).toFixed(1) + '%'
}

const levels = computed(() => LEVELS.map((label) => ({
  label,
  count: quotes.value.filter((q) => q.price_level === label).length
})));

const activeQuotes = computed(() => {
  const kw = keyword.value.trim();
  return quotes.value.filter((q) => {
    if (levelTab.value && q.price_level !== levelTab.value) return false
    if (!kw) return true
    return String(q.quote_no || '').includes(kw) || String(q.customer_name || '').includes(kw)
  })
});
const pagedQuotes = computed(() => {
  const start = (page.value - 1) * pageSize;
  return activeQuotes.value.slice(start, start + pageSize)
});

const visibleAllocs = computed(() => {
  if (!statusFilter.value) return allocs.value
  return allocs.value.filter((a) => a.status_id === statusFilter.value)
});
const visibleCustomers = computed(() => {
  if (!statusFilter.value) return customers.value
  const ids = new Set(visibleAllocs.value.map((a) => a.customer_id));
  return customers.value.filter((c) => ids.has(c.customer_id))
});

const currentQuote = computed(() => quotes.value.find((q) => q.quote_id === selectedQuoteId.value) || null);
const currentCustomer = computed(() => customers.value.find((c) => c.customer_id === selectedCustomerId.value) || null);
const currentAlloc = computed(() => allocs.value.find((a) => a.alloc_id === selectedAllocId.value) || null);
const selectedProduct = computed(() => products.value.find((p) => p.product_id === selectedProductId.value) || null);

const relatedCount = computed(() => {
  if (!currentAlloc.value) return 0
  const id = String(currentAlloc.value.alloc_id);
  return products.value.filter((p) => String(p.bound_alloc_ids || '').split(',').includes(id)).length
});
const freeCount = computed(() => Math.max(products.value.length - relatedCount.value, 0));
const boundProducts = computed(() => {
  if (!currentAlloc.value) return []
  const id = String(currentAlloc.value.alloc_id);
  return products.value.filter((p) => String(p.bound_alloc_ids || '').split(',').includes(id))
});

const kpiCards = computed(() => ([
  { key: 'total', label: '分配单', value: kpi.value.total_cnt || 0, tone: 'plain' },
  { key: 'active', label: '已生效', value: kpi.value.active_cnt || 0, tone: 'ok', filter: ST_ACTIVE },
  { key: 'wait', label: '待审', value: kpi.value.wait_cnt || 0, tone: 'warn', filter: ST_WAIT },
  { key: 'stop', label: '已停用', value: kpi.value.stop_cnt || 0, tone: 'muted', filter: '390602147730952192' },
  { key: 'over', label: '超额度', value: kpi.value.over_cnt || 0, tone: 'danger' },
  { key: 'sale', label: '可售商品', value: kpi.value.sale_cnt || 0, tone: 'plain' }
]));

function isExpanded (id) {
  return expandedIds.value.includes(id)
}
function toggleExpand (id) {
  if (isExpanded(id)) expandedIds.value = expandedIds.value.filter((x) => x !== id);
  else expandedIds.value = expandedIds.value.concat([id]);
}
function allocsOf (customerId) {
  return visibleAllocs.value.filter((a) => a.customer_id === customerId)
}
function statusTone (s) {
  if (s === '启用') return 'is-ok'
  if (s === '停用') return 'is-muted'
  return 'is-danger'
}
function allocTone (s) {
  if (s === '已生效') return 'is-ok'
  if (s === '待审') return 'is-warn'
  return 'is-muted'
}
function productTone (p) {
  if (boundFlag(p)) return 'bound'
  if (p.product_status === '可售') return 'ok'
  if (p.product_status === '草稿') return 'draft'
  return 'stop'
}
function boundFlag (p) {
  if (!currentAlloc.value) return false
  return String(p.bound_alloc_ids || '').split(',').includes(String(currentAlloc.value.alloc_id))
}

async function callService (url, body) {
  const res = await request({ url, method: 'post', data: Object.assign({ page: 1, perPage: 500 }, {}) });
  if (!res || Number(res.code) !== 200) throw new Error((res && res.msg) || '数据服务未返回 200')
  const data = res.data || {};
  const list = Array.isArray(data) ? data : (data.rows || []);
  return list
}
async function callApi (url, body, method) {
  const res = await request({ url, method: method || 'post', data: body || {} });
  if (!res || Number(res.code) !== 200) throw new Error((res && res.msg) || '接口未返回 200')
  return res
}

async function loadAll (keepSelection) {
  loading.value = true;
  error.value = '';
  try {
    const [k, q, c, a, p] = await Promise.all([
      callService(URL_KPI),
      callService(URL_QUOTES),
      callService(URL_CUSTOMERS),
      callService(URL_ALLOCS),
      callService(URL_PRODUCTS)
    ]);
    kpi.value = (k && k[0]) || {};
    quotes.value = q || [];
    customers.value = c || [];
    allocs.value = a || [];
    products.value = p || [];
    if (!levelTab.value && levels.value.length) levelTab.value = levels.value[0].label;
    const prevAlloc = selectedAllocId.value;
    if (!keepSelection || !prevAlloc || !allocs.value.some((x) => x.alloc_id === prevAlloc)) {
      initSelection();
    } else {
      nextTick(renderChart);
    }
  } catch (e) {
    error.value = e.message || String(e);
  } finally {
    loading.value = false;
    nextTick(() => { renderChart(); initSortables(); });
  }
}

function initSelection () {
  const firstQuote = pagedQuotes.value[0] || quotes.value[0] || null;
  if (firstQuote) {
    selectedQuoteId.value = firstQuote.quote_id;
    const cust = customers.value.find((c) => c.customer_id === firstQuote.customer_id) || null;
    if (cust && allocsOf(cust.customer_id).length) {
      selectCustomer(cust);
      return
    }
  }
  const withAlloc = customers.value.find((c) => allocsOf(c.customer_id).length);
  if (withAlloc) selectCustomer(withAlloc);
  else if (customers.value.length) selectCustomer(customers.value[0]);
}

function selectQuote (q) {
  selectedQuoteId.value = q.quote_id;
  const cust = customers.value.find((c) => c.customer_id === q.customer_id);
  if (cust && allocsOf(cust.customer_id).length) selectCustomer(cust);
}

function selectCustomer (c, silent) {
  selectedCustomerId.value = c.customer_id;
  if (!isExpanded(c.customer_id)) toggleExpand(c.customer_id);
  const list = allocsOf(c.customer_id);
  if (list.length) selectAlloc(list[0]);
  else selectedAllocId.value = null;
}

function selectAlloc (a, silent) {
  selectedAllocId.value = a.alloc_id;
  selectedProductId.value = null;
  const cust = customers.value.find((c) => c.customer_id === a.customer_id);
  if (cust && cust.customer_id !== selectedCustomerId.value) {
    selectedCustomerId.value = cust.customer_id;
    if (!isExpanded(cust.customer_id)) toggleExpand(cust.customer_id);
  }
  nextTick(initSortables);
}

function onLevelChange () {
  page.value = 1;
  const first = pagedQuotes.value[0];
  if (first) selectQuote(first);
}

function toggleStatus (st) {
  statusFilter.value = statusFilter.value === st ? '' : st;
  if (statusFilter.value) {
    const list = visibleAllocs.value;
    if (list.length) {
      const c = customers.value.find((x) => x.customer_id === list[0].customer_id);
      if (c) selectCustomer(c);
    }
  }
}

function moveQuote (step) {
  const list = pagedQuotes.value;
  if (!list.length) return
  const idx = list.findIndex((q) => q.quote_id === selectedQuoteId.value);
  const next = list[Math.min(Math.max(idx + step, 0), list.length - 1)] || list[0];
  selectQuote(next);
}

function clearFilter () {
  keyword.value = '';
  levelTab.value = LEVELS[0];
  page.value = 1;
}

function showFail (rule, expect, actual, text) {
  failInfo.value = { rule: rule, expect: expect, actual: actual, text: text };
  failOpen.value = true;
}

async function attemptBind (p) {
  if (!p) return
  const alloc = currentAlloc.value;
  const cust = currentCustomer.value;
  const quote = currentQuote.value;
  if (!alloc) {
    ElMessage.warning('请先在中栏选择一张分配单');
    return
  }
  if (p.product_status === '停售') {
    showFail('商品状态', '可售或草稿', '停售', '该商品已停售，不能分配到客户可售范围');
    return
  }
  if (p.product_status === '草稿') {
    showFail('商品状态', '可售', '草稿', '草稿商品未上架，不能分配到客户可售范围');
    return
  }
  if (!quote) {
    showFail('报价来源', '已选生效报价', '未选', '请先在左栏选择一张生效报价，再投放商品');
    return
  }
  if (boundFlag(p)) {
    ElMessage.info('该商品已在该分配单范围内，无需重复分配');
    return
  }
  if (String(quote.price_level) !== String(cust.price_level)) {
    showFail('① 等级一致', String(cust.price_level), String(quote.price_level), '报价等级与客户价格等级不一致，分配未完成');
    return
  }
  if (quote.quote_status !== '生效') {
    showFail('② 报价生效', '生效', quote.quote_status || '未生效', '该报价单未生效，不能用于分配');
    return
  }
  const used = Number(cust.used_amt || 0);
  const price = Number(cust.level_price || 0);
  const quota = Number(alloc.credit_quota || 0);
  if (used + price > quota) {
    showFail('③ 额度校验', money(quota), money(used + price), '客户已用额度加本次分配金额超过信用额度，分配未完成');
    return
  }
  await doBind(p);
}

async function doBind (p) {
  binding.value = true;
  const alloc = currentAlloc.value;
  try {
    const detailRes = await request({ url: URL_ALLOC_CREATE + '/' + alloc.alloc_id, method: 'get' });
    const detail = (detailRes && detailRes.data) || {};
    const ids = String(detail.product_list || '').split(',').filter((x) => x);
    if (ids.indexOf(String(p.product_id)) < 0) ids.push(String(p.product_id));
    await callApi(URL_ALLOC_CREATE + '/' + alloc.alloc_id, {
      alloc_no: detail.alloc_no,
      customer_id: detail.customer_id,
      credit_quota: detail.credit_quota,
      effect_date: detail.effect_date,
      alloc_status: detail.alloc_status,
      audit_status: '0',
      product_list: ids.join(',')
    }, 'put');
    await loadAll(true);
    ElMessage.success('已分配：' + p.product_name + ' → ' + alloc.alloc_no);
  } catch (e) {
    showFail('写关联', '关系写入成功', e.message || String(e), '关联写入未完成，本次未改变分配结果，请刷新后重试');
  } finally {
    binding.value = false;
  }
}

function bindSelected () {
  attemptBind(selectedProduct.value);
}

function openCreate () {
  const c = currentCustomer.value;
  if (!c) {
    ElMessage.warning('请先在中栏选择一个客户');
    return
  }
  createError.value = '';
  createForm.value = {
    alloc_no: '【测试】FP-NEW-' + String(Date.now()).slice(-6),
    customer_id: c.customer_id,
    customer_name: c.customer_name,
    credit_quota: '',
    effect_date: today()
  };
  createOpen.value = true;
}

async function submitCreate () {
  const f = createForm.value;
  const no = String(f.alloc_no || '').trim();
  if (!no) { createError.value = '分配单号必填'; return }
  if (allocs.value.some((a) => String(a.alloc_no) === no)) { createError.value = '分配单号已存在，请更换'; return }
  const quota = Number(f.credit_quota);
  if (!f.credit_quota || Number.isNaN(quota) || quota <= 0) { createError.value = '信用额度必填且必须大于 0'; return }
  if (!f.customer_id) { createError.value = '客户必选'; return }
  submitting.value = true;
  try {
    const res = await callApi(URL_ALLOC_CREATE, {
      alloc_no: no,
      customer_id: f.customer_id,
      credit_quota: quota,
      effect_date: f.effect_date,
      alloc_status: ST_WAIT
    });
    const newId = (res.data && (res.data.id || res.data.alloc_id)) || null;
    if (newId) {
      try {
        await callApi(URL_BIND, {
          mainTable: 'lc_customer_alloc_jxc',
          mainId: newId,
          fieldName: 'customer_id',
          relateTable: 'lc_customer_jxc',
          relateId: f.customer_id
        });
      } catch (e) { /* 客户关系列由平台写入，绑定失败不阻断建单 */ }
    }
    createOpen.value = false;
    ElMessage.success('分配单已创建：' + no);
    await loadAll(false);
    const created = allocs.value.find((a) => String(a.alloc_no) === no);
    if (created) selectAlloc(created);
  } catch (e) {
    createError.value = e.message || String(e);
  } finally {
    submitting.value = false;
  }
}

async function reload () {
  await loadAll(true);
}

function renderChart () {
  if (!chartEl.value) return
  if (!chart) chart = echarts.init(chartEl.value);
  const data = levels.value;
  chart.setOption({
    grid: { left: 6, right: 8, top: 8, bottom: 4, containLabel: true },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: data.map((d) => d.label),
      axisLabel: { interval: 0, fontSize: 9, color: '#7B8BA3' },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      minInterval: 1,
      axisLabel: { fontSize: 9, color: '#7B8BA3' },
      splitLine: { lineStyle: { color: '#EEF3FA' } }
    },
    series: [{
      type: 'bar',
      barWidth: 12,
      data: data.map((d) => d.count),
      itemStyle: { borderRadius: [4, 4, 0, 0], color: '#1B5FA8' },
      label: { show: true, position: 'top', fontSize: 10, color: '#12386E' }
    }]
  });
  chart.resize();
}

function initSortables () {
  destroySortables();
  if (gridEl.value) {
    sortGrid = Sortable.create(gridEl.value, {
      group: { name: 'ad-prod', pull: 'clone', put: false },
      sort: false,
      animation: 150,
      filter: '.is-blocked',
      onStart: () => { dropActive.value = true; },
      onEnd: () => { dropActive.value = false; }
    });
  }
  if (dropEl.value) {
    sortDrop = Sortable.create(dropEl.value, {
      group: { name: 'ad-prod', pull: false, put: true },
      sort: false,
      animation: 150,
      onAdd: (evt) => {
        const id = evt.item.getAttribute('data-prod');
        evt.item.remove();
        dropActive.value = false;
        const p = products.value.find((x) => String(x.product_id) === String(id));
        if (p) attemptBind(p);
      }
    });
  }
}

function destroySortables () {
  if (sortGrid) { sortGrid.destroy(); sortGrid = null; }
  if (sortDrop) { sortDrop.destroy(); sortDrop = null; }
}

function onResize () { if (chart) chart.resize(); }

onMounted(async () => {
  window.addEventListener('resize', onResize);
  await loadAll(false);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  destroySortables();
  if (chart) { chart.dispose(); chart = null; }
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_skeleton = resolveComponent("el-skeleton");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_date_picker = resolveComponent("el-date-picker");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
          return (openBlock(), createElementBlock("button", {
            key: k.key,
            type: "button",
            class: normalizeClass(["ad-chip", ['is-' + k.tone, { 'is-on': k.filter && statusFilter.value === k.filter }]]),
            onClick: $event => (k.filter ? toggleStatus(k.filter) : null)
          }, [
            createElementVNode("span", _hoisted_5, toDisplayString(k.label), 1),
            createElementVNode("strong", _hoisted_6, toDisplayString(k.value), 1)
          ], 10, _hoisted_4))
        }), 128)),
        _cache[22] || (_cache[22] = createElementVNode("span", { class: "ad-divider" }, null, -1)),
        createElementVNode("span", _hoisted_7, [
          _cache[17] || (_cache[17] = createTextVNode("平均额度 ", -1)),
          createElementVNode("b", null, toDisplayString(money(kpi.value.avg_quota)), 1)
        ]),
        createElementVNode("span", _hoisted_8, [
          _cache[18] || (_cache[18] = createTextVNode("占用均值 ", -1)),
          createElementVNode("b", null, toDisplayString(pct(kpi.value.avg_pct)), 1)
        ]),
        createElementVNode("span", _hoisted_9, [
          _cache[19] || (_cache[19] = createTextVNode("最高 ", -1)),
          createElementVNode("b", null, toDisplayString(pct(kpi.value.max_pct)), 1)
        ]),
        createElementVNode("span", _hoisted_10, [
          _cache[20] || (_cache[20] = createTextVNode("关系总数 ", -1)),
          createElementVNode("b", null, toDisplayString(kpi.value.related_cnt || 0), 1)
        ]),
        createElementVNode("span", _hoisted_11, "数据截至 " + toDisplayString(kpi.value.anchor_time || '未取到'), 1),
        createElementVNode("button", {
          type: "button",
          class: "ad-btn ad-btn--plain",
          disabled: loading.value,
          onClick: reload
        }, [...(_cache[21] || (_cache[21] = [
          createElementVNode("i", { class: "fa-solid fa-rotate" }, null, -1),
          createTextVNode(" 刷新 ", -1)
        ]))], 8, _hoisted_12)
      ]),
      createElementVNode("div", _hoisted_13, [
        createElementVNode("span", _hoisted_14, "生效报价 5 档（" + toDisplayString(quotes.value.length) + "）", 1),
        createElementVNode("div", {
          ref_key: "chartEl",
          ref: chartEl,
          class: "ad-chart"
        }, null, 512)
      ])
    ]),
    createElementVNode("div", _hoisted_15, [
      createElementVNode("section", _hoisted_16, [
        createElementVNode("div", _hoisted_17, [
          createVNode(_component_el_tabs, {
            modelValue: levelTab.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((levelTab).value = $event)),
            class: "ad-tabs",
            onTabChange: onLevelChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(levels.value, (lv) => {
                return (openBlock(), createBlock(_component_el_tab_pane, {
                  key: lv.label,
                  name: lv.label,
                  label: lv.label + ' ' + lv.count
                }, null, 8, ["name", "label"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
            size: "small",
            clearable: "",
            class: "ad-search",
            placeholder: "报价单号 / 客户",
            onInput: _cache[2] || (_cache[2] = $event => (page.value = 1))
          }, null, 8, ["modelValue"])
        ]),
        createElementVNode("div", {
          class: "ad-col-body",
          tabindex: "0",
          onKeydown: [
            _cache[3] || (_cache[3] = withKeys(withModifiers($event => (moveQuote(-1)), ["prevent"]), ["up"])),
            _cache[4] || (_cache[4] = withKeys(withModifiers($event => (moveQuote(1)), ["prevent"]), ["down"]))
          ]
        }, [
          (loading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_18, [
                createVNode(_component_el_skeleton, {
                  rows: 4,
                  animated: ""
                })
              ]))
            : (error.value)
              ? (openBlock(), createElementBlock("div", _hoisted_19, [
                  createElementVNode("p", null, "报价队列读取异常：" + toDisplayString(error.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "ad-btn ad-btn--plain",
                    onClick: reload
                  }, "重试")
                ]))
              : (pagedQuotes.value.length === 0)
                ? (openBlock(), createElementBlock("div", _hoisted_20, [
                    createElementVNode("p", null, toDisplayString(levelTab.value || '当前') + "没有生效报价", 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "ad-btn ad-btn--plain",
                      onClick: clearFilter
                    }, "清空筛选")
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_21, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pagedQuotes.value, (q) => {
                      return (openBlock(), createElementBlock("li", {
                        key: q.quote_id,
                        class: normalizeClass(["ad-quote", { 'is-active': q.quote_id === selectedQuoteId.value }]),
                        role: "option",
                        "aria-selected": q.quote_id === selectedQuoteId.value ? 'true' : 'false',
                        onClick: $event => (selectQuote(q))
                      }, [
                        createElementVNode("div", _hoisted_23, [
                          createElementVNode("span", _hoisted_24, toDisplayString(q.quote_no), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["ad-tag", q.level_match ? 'is-ok' : 'is-warn'])
                          }, toDisplayString(q.level_match ? '等级一致' : '等级不一致'), 3)
                        ]),
                        createElementVNode("div", _hoisted_25, toDisplayString(q.customer_name || '未登记') + " · " + toDisplayString(q.customer_code), 1),
                        createElementVNode("div", _hoisted_26, [
                          createElementVNode("span", null, toDisplayString(q.price_level), 1),
                          createElementVNode("span", null, "生效起 " + toDisplayString(q.start_date || '—'), 1),
                          createElementVNode("span", _hoisted_27, "已用 " + toDisplayString(money(q.used_amt)), 1)
                        ])
                      ], 10, _hoisted_22))
                    }), 128))
                  ]))
        ], 32),
        createElementVNode("div", _hoisted_28, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[5] || (_cache[5] = $event => ((page).value = $event)),
            size: "small",
            layout: "prev, pager, next",
            "page-size": pageSize,
            total: activeQuotes.value.length,
            background: ""
          }, null, 8, ["current-page", "total"]),
          createElementVNode("span", _hoisted_29, "共 " + toDisplayString(activeQuotes.value.length) + " 条", 1)
        ])
      ]),
      createElementVNode("section", _hoisted_30, [
        createElementVNode("div", _hoisted_31, [
          createElementVNode("div", _hoisted_32, [
            _cache[23] || (_cache[23] = createElementVNode("span", null, "客户 / 分配单", -1)),
            createElementVNode("em", null, toDisplayString(visibleCustomers.value.length) + " 客户 · " + toDisplayString(visibleAllocs.value.length) + " 单", 1)
          ]),
          createElementVNode("button", {
            type: "button",
            class: "ad-btn ad-btn--primary",
            disabled: !currentCustomer.value,
            onClick: openCreate
          }, [...(_cache[24] || (_cache[24] = [
            createElementVNode("i", { class: "fa-solid fa-plus" }, null, -1),
            createTextVNode(" 新建分配单 ", -1)
          ]))], 8, _hoisted_33)
        ]),
        createElementVNode("div", _hoisted_34, [
          (loading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_35, [
                createVNode(_component_el_skeleton, {
                  rows: 5,
                  animated: ""
                })
              ]))
            : (visibleCustomers.value.length === 0)
              ? (openBlock(), createElementBlock("div", _hoisted_36, [
                  _cache[25] || (_cache[25] = createElementVNode("p", null, "没有符合当前状态的客户", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "ad-btn ad-btn--plain",
                    onClick: _cache[6] || (_cache[6] = $event => (toggleStatus('')))
                  }, "清除状态筛选")
                ]))
              : (openBlock(), createElementBlock("ul", _hoisted_37, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(visibleCustomers.value, (c) => {
                    return (openBlock(), createElementBlock("li", {
                      key: c.customer_id,
                      class: "ad-tree-node"
                    }, [
                      createElementVNode("button", {
                        type: "button",
                        class: normalizeClass(["ad-cust", { 'is-active': c.customer_id === selectedCustomerId.value }]),
                        onClick: $event => (selectCustomer(c))
                      }, [
                        createElementVNode("i", {
                          class: normalizeClass(["fa-solid", isExpanded(c.customer_id) ? 'fa-chevron-down' : 'fa-chevron-right'])
                        }, null, 2),
                        createElementVNode("span", _hoisted_39, toDisplayString(c.customer_name), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["ad-tag", statusTone(c.customer_status)])
                        }, toDisplayString(c.customer_status), 3),
                        createElementVNode("span", _hoisted_40, toDisplayString(c.alloc_cnt) + " 单", 1)
                      ], 10, _hoisted_38),
                      createElementVNode("div", _hoisted_41, [
                        createElementVNode("span", null, toDisplayString(c.price_level), 1),
                        createElementVNode("span", null, "额度 " + toDisplayString(money(c.credit_quota)), 1),
                        createElementVNode("span", null, "已用 " + toDisplayString(money(c.used_amt)), 1),
                        createElementVNode("span", {
                          class: normalizeClass({ 'ad-over': Number(c.over_flag) === 1 })
                        }, "可分配 " + toDisplayString(money(Math.max(Number(c.credit_quota) - Number(c.used_amt), 0))), 3)
                      ]),
                      (isExpanded(c.customer_id))
                        ? (openBlock(), createElementBlock("ul", _hoisted_42, [
                            (allocsOf(c.customer_id).length === 0)
                              ? (openBlock(), createElementBlock("li", _hoisted_43, [
                                  _cache[26] || (_cache[26] = createTextVNode(" 该客户暂无分配单 ", -1)),
                                  createElementVNode("button", {
                                    type: "button",
                                    class: "ad-btn ad-btn--plain",
                                    onClick: $event => {selectCustomer(c); openCreate();}
                                  }, "立即新建", 8, _hoisted_44)
                                ]))
                              : createCommentVNode("", true),
                            (openBlock(true), createElementBlock(Fragment, null, renderList(allocsOf(c.customer_id), (a) => {
                              return (openBlock(), createElementBlock("li", {
                                key: a.alloc_id,
                                class: normalizeClass(["ad-alloc", { 'is-active': a.alloc_id === selectedAllocId.value }]),
                                onClick: $event => (selectAlloc(a))
                              }, [
                                createElementVNode("div", _hoisted_46, [
                                  createElementVNode("span", _hoisted_47, toDisplayString(a.alloc_no), 1),
                                  createElementVNode("span", {
                                    class: normalizeClass(["ad-tag", allocTone(a.alloc_status)])
                                  }, toDisplayString(a.alloc_status), 3)
                                ]),
                                createElementVNode("div", _hoisted_48, [
                                  createElementVNode("div", _hoisted_49, [
                                    createElementVNode("i", {
                                      style: normalizeStyle({ width: Math.min(Number(a.used_pct) || 0, 100) + '%' })
                                    }, null, 4)
                                  ]),
                                  createElementVNode("span", {
                                    class: normalizeClass({ 'ad-over': Number(a.over_flag) === 1 })
                                  }, toDisplayString(pct(a.used_pct)), 3)
                                ]),
                                createElementVNode("div", _hoisted_50, [
                                  createElementVNode("span", null, "已用 " + toDisplayString(money(a.used_amt)) + " / " + toDisplayString(money(a.credit_quota)), 1),
                                  createElementVNode("span", null, "已关联 " + toDisplayString(a.related_cnt) + " 件", 1)
                                ])
                              ], 10, _hoisted_45))
                            }), 128))
                          ]))
                        : createCommentVNode("", true)
                    ]))
                  }), 128))
                ]))
        ])
      ]),
      createElementVNode("section", _hoisted_51, [
        createElementVNode("div", _hoisted_52, [
          createElementVNode("div", _hoisted_53, [
            _cache[27] || (_cache[27] = createElementVNode("span", null, "商品资源格", -1)),
            (currentAlloc.value)
              ? (openBlock(), createElementBlock("em", _hoisted_54, toDisplayString(currentAlloc.value.alloc_no) + " · 已关联 " + toDisplayString(relatedCount.value) + " / 空闲 " + toDisplayString(freeCount.value), 1))
              : (openBlock(), createElementBlock("em", _hoisted_55, "请在中栏选择一张分配单"))
          ]),
          _cache[28] || (_cache[28] = createElementVNode("div", { class: "ad-rule" }, [
            createElementVNode("span", null, "① 等级一致"),
            createElementVNode("span", null, "② 报价生效"),
            createElementVNode("span", null, "③ 已用 + 本次金额 ≤ 信用额度")
          ], -1))
        ]),
        createElementVNode("div", {
          id: "adDropZone",
          ref_key: "dropEl",
          ref: dropEl,
          class: normalizeClass(["ad-drop", { 'is-over': dropActive.value, 'is-disabled': !currentAlloc.value }])
        }, [
          _cache[29] || (_cache[29] = createElementVNode("div", { class: "ad-drop-text" }, [
            createElementVNode("i", { class: "fa-solid fa-hand-pointer" }),
            createElementVNode("span", null, "把右侧商品格拖到这里，或点选商品格后点投放")
          ], -1)),
          createElementVNode("button", {
            type: "button",
            class: "ad-btn ad-btn--primary",
            disabled: !selectedProduct.value || !currentAlloc.value || binding.value,
            onClick: bindSelected
          }, toDisplayString(binding.value ? '投放中…' : '分配到本分配单'), 9, _hoisted_56)
        ], 2),
        createElementVNode("div", _hoisted_57, [
          (loading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_58, [
                createVNode(_component_el_skeleton, {
                  rows: 5,
                  animated: ""
                })
              ]))
            : (products.value.length === 0)
              ? (openBlock(), createElementBlock("div", _hoisted_59, [
                  _cache[30] || (_cache[30] = createElementVNode("p", null, "暂无商品资源", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "ad-btn ad-btn--plain",
                    onClick: reload
                  }, "刷新")
                ]))
              : (openBlock(), createElementBlock("div", {
                  key: 2,
                  class: "ad-grid",
                  id: "adProductGrid",
                  ref_key: "gridEl",
                  ref: gridEl
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(products.value, (p) => {
                    return (openBlock(), createElementBlock("div", {
                      key: p.product_id,
                      class: normalizeClass(["ad-cell", [
                'is-' + productTone(p),
                { 'is-blocked': p.product_status === '停售', 'is-selected': p.product_id === selectedProductId.value }
              ]]),
                      "data-prod": p.product_id,
                      draggable: p.product_status !== '停售',
                      title: p.product_name + ' · ' + p.product_spec,
                      onClick: $event => (selectedProductId.value = p.product_id)
                    }, [
                      createElementVNode("span", _hoisted_61, toDisplayString(p.product_name), 1),
                      createElementVNode("span", _hoisted_62, toDisplayString(p.product_code), 1),
                      createElementVNode("span", _hoisted_63, toDisplayString(boundFlag(p) ? '已关联' : (p.product_status === '停售' ? '不可拖' : '可拖入')), 1)
                    ], 10, _hoisted_60))
                  }), 128))
                ], 512))
        ]),
        createElementVNode("div", _hoisted_64, [
          createElementVNode("span", null, "本单已关联 " + toDisplayString(relatedCount.value) + " 件", 1),
          createElementVNode("button", {
            type: "button",
            class: "ad-btn ad-btn--plain",
            disabled: !currentAlloc.value,
            onClick: _cache[7] || (_cache[7] = $event => (boundOpen.value = true))
          }, "查看已关联清单", 8, _hoisted_65)
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: failOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((failOpen).value = $event)),
      title: "投放校验未通过",
      width: "520px",
      class: "ad-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "ad-btn ad-btn--plain",
          onClick: _cache[8] || (_cache[8] = $event => (failOpen.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_66, [
          createElementVNode("p", _hoisted_67, "未通过：" + toDisplayString(failInfo.value.rule), 1),
          createElementVNode("p", _hoisted_68, [
            _cache[31] || (_cache[31] = createTextVNode("期望：", -1)),
            createElementVNode("b", null, toDisplayString(failInfo.value.expect), 1)
          ]),
          createElementVNode("p", _hoisted_69, [
            _cache[32] || (_cache[32] = createTextVNode("实际：", -1)),
            createElementVNode("b", _hoisted_70, toDisplayString(failInfo.value.actual), 1)
          ]),
          createElementVNode("p", _hoisted_71, toDisplayString(failInfo.value.text), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: createOpen.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((createOpen).value = $event)),
      title: "新建客户供货分配单",
      width: "560px",
      class: "ad-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "ad-btn ad-btn--plain",
          onClick: _cache[13] || (_cache[13] = $event => (createOpen.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "ad-btn ad-btn--primary",
          disabled: submitting.value,
          onClick: submitCreate
        }, toDisplayString(submitting.value ? '提交中…' : '确认新建'), 9, _hoisted_78)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_72, [
          createElementVNode("label", _hoisted_73, [
            _cache[33] || (_cache[33] = createElementVNode("span", null, [
              createTextVNode("分配单号 "),
              createElementVNode("em", null, "*")
            ], -1)),
            createVNode(_component_el_input, {
              modelValue: createForm.value.alloc_no,
              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((createForm.value.alloc_no) = $event)),
              size: "small",
              placeholder: "【测试】FP-NEW-001"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_74, [
            _cache[34] || (_cache[34] = createElementVNode("span", null, "客户", -1)),
            createVNode(_component_el_input, {
              "model-value": createForm.value.customer_name,
              size: "small",
              disabled: ""
            }, null, 8, ["model-value"])
          ]),
          createElementVNode("label", _hoisted_75, [
            _cache[35] || (_cache[35] = createElementVNode("span", null, [
              createTextVNode("信用额度（元） "),
              createElementVNode("em", null, "*")
            ], -1)),
            createVNode(_component_el_input, {
              modelValue: createForm.value.credit_quota,
              "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((createForm.value.credit_quota) = $event)),
              size: "small",
              placeholder: "必填，大于 0"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_76, [
            _cache[36] || (_cache[36] = createElementVNode("span", null, "生效日期", -1)),
            createVNode(_component_el_date_picker, {
              modelValue: createForm.value.effect_date,
              "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((createForm.value.effect_date) = $event)),
              type: "date",
              size: "small",
              "value-format": "YYYY-MM-DD",
              style: {"width":"100%"}
            }, null, 8, ["modelValue"])
          ]),
          (createError.value)
            ? (openBlock(), createElementBlock("p", _hoisted_77, toDisplayString(createError.value), 1))
            : createCommentVNode("", true),
          _cache[37] || (_cache[37] = createElementVNode("p", { class: "ad-form-hint" }, "新建后状态为「待审」，需在销售经理工作台审批生效；单号不可与已有 30 张重复。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: boundOpen.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((boundOpen).value = $event)),
      title: "本单已关联商品",
      width: "640px",
      class: "ad-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "ad-btn ad-btn--plain",
          onClick: _cache[15] || (_cache[15] = $event => (boundOpen.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        (boundProducts.value.length === 0)
          ? (openBlock(), createElementBlock("div", _hoisted_79, [...(_cache[38] || (_cache[38] = [
              createElementVNode("p", null, "本单还没有关联商品", -1)
            ]))]))
          : (openBlock(), createElementBlock("ul", _hoisted_80, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(boundProducts.value, (p) => {
                return (openBlock(), createElementBlock("li", {
                  key: p.product_id
                }, [
                  createElementVNode("span", null, toDisplayString(p.product_name), 1),
                  createElementVNode("em", null, toDisplayString(p.product_code) + " · " + toDisplayString(p.product_spec), 1)
                ]))
              }), 128))
            ]))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-01c5d82d"]]);

export { Page, Page as default };
