const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createCommentVNode, withKeys, withModifiers, createVNode, withCtx, createBlock, createTextVNode, nextTick  } = window.__HC_VUE__ || {};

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

const _hoisted_1 = {
  class: "rd",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "rd-band rd-band--kpi" };
const _hoisted_3 = { class: "rd-band__hd" };
const _hoisted_4 = { class: "rd-band__meta" };
const _hoisted_5 = { class: "rd-kpi" };
const _hoisted_6 = ["onClick"];
const _hoisted_7 = { class: "rd-card__label" };
const _hoisted_8 = { class: "rd-card__num" };
const _hoisted_9 = { class: "rd-card__foot" };
const _hoisted_10 = { class: "rd-card__count" };
const _hoisted_11 = { class: "rd-work" };
const _hoisted_12 = { class: "rd-side" };
const _hoisted_13 = { class: "rd-window" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = ["data-metric"];
const _hoisted_16 = {
  key: 0,
  class: "rd-pool__tip"
};
const _hoisted_17 = { class: "rd-slots" };
const _hoisted_18 = { class: "rd-slot__hd" };
const _hoisted_19 = ["onClick"];
const _hoisted_20 = ["aria-label", "onKeydown"];
const _hoisted_21 = {
  key: 0,
  class: "rd-token rd-token--in"
};
const _hoisted_22 = {
  key: 1,
  class: "rd-slot__ph"
};
const _hoisted_23 = { class: "rd-side__tip" };
const _hoisted_24 = { class: "rd-main" };
const _hoisted_25 = { class: "rd-main__hd" };
const _hoisted_26 = { class: "rd-main__meta" };
const _hoisted_27 = ["onClick"];
const _hoisted_28 = { class: "rd-pager" };
const _hoisted_29 = { class: "rd-drill" };
const _hoisted_30 = { class: "rd-crumb" };
const _hoisted_31 = ["onClick"];
const _hoisted_32 = {
  key: 0,
  class: "rd-crumb__sep"
};
const _hoisted_33 = {
  key: 0,
  class: "rd-crumb__state"
};
const _hoisted_34 = {
  key: 1,
  class: "rd-crumb__err"
};
const _hoisted_35 = { class: "rd-recalc__flag" };
const _hoisted_36 = { class: "rd-nodes" };
const _hoisted_37 = ["onClick"];
const _hoisted_38 = { class: "rd-node__label" };
const _hoisted_39 = { class: "rd-node__val" };
const _hoisted_40 = { class: "rd-node__sub" };
const _hoisted_41 = {
  key: 0,
  class: "rd-empty"
};
const _hoisted_42 = ["onClick"];
const _hoisted_43 = {
  key: 0,
  class: "rd-empty"
};
const _hoisted_44 = {
  key: 0,
  class: "rd-row"
};
const _hoisted_45 = { class: "rd-row__foot" };
const _hoisted_46 = {
  key: 1,
  class: "rd-empty"
};
const _hoisted_47 = { class: "rd-band rd-band--views" };
const _hoisted_48 = { class: "rd-views" };
const _hoisted_49 = { class: "rd-views__hd" };
const _hoisted_50 = { class: "rd-views__row" };
const _hoisted_51 = ["disabled"];
const _hoisted_52 = { class: "rd-views__chips" };
const _hoisted_53 = ["onClick"];
const _hoisted_54 = {
  key: 0,
  class: "rd-pool__tip"
};
const _hoisted_55 = {
  key: 0,
  class: "rd-doc"
};
const _hoisted_56 = { class: "rd-export" };
const _hoisted_57 = ["onClick"];
const _hoisted_58 = {
  key: 0,
  class: "rd-empty"
};
const MARK = '[[DRILL_VIEWS]]';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
// --- Browser Console & Prototype Safeguards ---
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


const SVC = {
  kpi: '/api/lc/data-service/biz_drill_kpi',
  dim: '/api/lc/data-service/biz_drill_dim',
  layer: '/api/lc/data-service/biz_drill_layer',
  saveView: '/api/lc/data-service/biz_drill_save_view'
};
const METRIC_META = {
  income: { name: '收入', tone: 'income', kind: 'money', caliber: 'SUM(income_amount) · M44' },
  gross: { name: '毛利', tone: 'gross', kind: 'money', caliber: 'SUM(gross_profit) · M44' },
  gross_rate: { name: '毛利率', tone: 'grossrate', kind: 'pct', caliber: 'SUM(毛利)/SUM(收入) · M44' },
  turnover: { name: '库存周转', tone: 'turnover', kind: 'num', caliber: 'AVG(turnover_rate) · M44' },
  risk: { name: '往来风险', tone: 'risk', kind: 'money', caliber: 'SUM(risk_amount) · M44' },
  diff_rate: { name: '对账差异率', tone: 'diffrate', kind: 'pct', caliber: 'AVG(diff_rate) · M43' }
};
const METRIC_KEYS = Object.keys(METRIC_META);

const apiUrl = (path) =>
  typeof window.__HC_API_URL__ === 'function'
    ? window.__HC_API_URL__(path)
    : ((window.__HC_BASE_API__ || '') || '') + path;
const call = async (path, body) => {
  const res = await request({ url: apiUrl(path), method: 'post', data: body || {} });
  if (res && res.code !== undefined && res.code !== 200) throw new Error(res.msg || '接口异常')
  return res && res.data !== undefined ? res.data : res
};
const putRow = async (id, data) => {
  const res = await request({ url: apiUrl('/lowCode/data/lc_biz_report_jxc/' + id), method: 'put', data });
  if (res && res.code !== undefined && res.code !== 200) throw new Error(res.msg || '写入失败')
  return res
};
const pickRows = (payload) => {
  if (Array.isArray(payload)) return payload
  if (payload && Array.isArray(payload.rows)) return payload.rows
  if (payload && payload.data && Array.isArray(payload.data.rows)) return payload.data.rows
  return []
};
const money = (v) => {
  const n = Number(v);
  if (!isFinite(n)) return '0.00'
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
};
const num2 = (v) => {
  const n = Number(v);
  return isFinite(n) ? n.toFixed(2) : '0.00'
};
const formatMetric = (key, v) => {
  const meta = METRIC_META[key] || { kind: 'num' };
  const n = Number(v);
  if (!isFinite(n)) return meta.kind === 'pct' ? '0.00%' : '0.00'
  if (meta.kind === 'money') return money(n)
  if (meta.kind === 'pct') return n.toFixed(2) + '%'
  return n.toFixed(2)
};
const metricName = (key) => (METRIC_META[key] ? METRIC_META[key].name : key);

const loading = ref(false);
const saving = ref(false);
const error = ref('');
const layerError = ref('');
const windowKey = ref('all');
const windows = [
  { key: 'all', label: '2026 全年' },
  { key: 'last12', label: '近 12 月' },
  { key: 'Q1', label: 'Q1' },
  { key: 'Q2', label: 'Q2' },
  { key: 'Q3', label: 'Q3' },
  { key: 'Q4', label: 'Q4' }
];
const kpiRows = ref([]);
const dimSource = ref([]);
const layerSource = ref([]);
const viewRows = ref([]);
const pendingViews = ref([]);
const slots = ref([
  { key: 'slot-1', metric: 'income' },
  { key: 'slot-2', metric: 'gross_rate' },
  { key: 'slot-3', metric: 'risk' }
]);
const activeMetric = ref('income');
const activePeriod = ref('');
const activeBoard = ref(null);
const docNode = ref(null);
const activeTab = ref('period');
const page = ref(1);
const docVisible = ref(false);
const exportVisible = ref(false);
const readVisible = ref(false);
const exportJson = ref('');
const viewName = ref('');
const saveState = ref('');
const savedViews = ref([]);
const poolRef = ref(null);
const slotRefs = ref([]);
const sortables = [];
let reqSeq = 0;

const setSlotRef = (el, i) => {
  if (el) slotRefs.value[i] = el;
};

const inWindow = (periodName) => {
  const p = String(periodName || '');
  if (windowKey.value === 'all' || windowKey.value === 'last12') return true
  if (windowKey.value === 'Q1') return p >= '2026-01' && p <= '2026-03'
  if (windowKey.value === 'Q2') return p >= '2026-04' && p <= '2026-06'
  if (windowKey.value === 'Q3') return p >= '2026-07' && p <= '2026-09'
  if (windowKey.value === 'Q4') return p >= '2026-10' && p <= '2026-12'
  return true
};

const kpiMap = computed(() => {
  const map = {};
  kpiRows.value.forEach((r) => { map[r.metric_key] = r; });
  return map
});
const dimAll = computed(() => dimSource.value.slice());
const dimRows = computed(() =>
  dimSource.value
    .filter((r) => inWindow(r.period_name))
    .slice()
    .sort((a, b) => String(b.period_name).localeCompare(String(a.period_name)))
);
const pagedDim = computed(() => dimRows.value.slice((page.value - 1) * 10, page.value * 10));
const periodNodes = computed(() =>
  layerSource.value
    .filter((r) => r.layer_key === 'period' && inWindow(r.period_name))
    .slice()
    .sort((a, b) => String(a.period_name).localeCompare(String(b.period_name)))
);
const boardAll = computed(() => layerSource.value.filter((r) => r.layer_key === 'board' && inWindow(r.period_name)));
const boardNodesFor = (periodName) => boardAll.value.filter((r) => r.period_name === periodName);
const boardList = computed(() => (activePeriod.value ? boardNodesFor(activePeriod.value) : boardAll.value));
const filledSlots = computed(() => slots.value.filter((s) => !!s.metric));
const poolMetrics = computed(() => {
  const used = slots.value.filter((s) => !!s.metric).map((s) => s.metric);
  return METRIC_KEYS.filter((k) => !used.includes(k)).map((k) => ({ key: k, name: metricName(k) }))
});
const slotTip = computed(() => {
  if (!poolMetrics.value.length) return '六指标已全部入槽；拖入重复指标会提示合并，不重复计数'
  return '拖指标入槽或聚焦槽位后回车放入；同一指标不可重复，重复拖入只提示合并'
});

const recompute = (key) => {
  const rows = dimRows.value;
  if (!rows.length) return 0
  const sum = (f) => rows.reduce((acc, r) => acc + Number(r[f] || 0), 0);
  const avg = (f) => sum(f) / rows.length;
  if (key === 'income') return sum('income')
  if (key === 'gross') return sum('gross')
  if (key === 'gross_rate') return sum('income') ? (sum('gross') / sum('income')) * 100 : 0
  if (key === 'turnover') return avg('turnover')
  if (key === 'risk') return sum('risk')
  if (key === 'diff_rate') return avg('diff_rate')
  return 0
};

const metrics = computed(() =>
  METRIC_KEYS.map((key) => {
    const meta = METRIC_META[key];
    const row = kpiMap.value[key] || {};
    const display = windowKey.value === 'all' ? formatMetric(key, row.metric_value) : formatMetric(key, recompute(key));
    return {
      key,
      name: meta.name,
      tone: meta.tone,
      display,
      caliber: row.caliber || meta.caliber,
      rows: row.row_cnt || 0,
      periods: row.period_cnt || 0
    }
  })
);
const anchorText = computed(() => {
  const times = layerSource.value.filter((r) => r.layer_key === 'board' && r.gen_time).map((r) => String(r.gen_time));
  if (!times.length) return '服务返回时间'
  return times.sort().slice(-1)[0].slice(0, 16)
});

const crumbs = computed(() => {
  const out = [{ label: metricName(activeMetric.value), layer: 'metric' }];
  if (activePeriod.value) out.push({ label: activePeriod.value, layer: 'period' });
  if (activeBoard.value) out.push({ label: activeBoard.value.board_name, layer: 'board' });
  if (docNode.value) out.push({ label: '单据', layer: 'doc' });
  return out
});

const totalRows = computed(() => dimRows.value.reduce((acc, r) => acc + Number(r.row_cnt || 0), 0));
const recalc = computed(() => {
  const kpiIncome = Number((kpiMap.value.income || {}).metric_value || 0);
  const allIncome = dimAll.value.reduce((acc, r) => acc + Number(r.income || 0), 0);
  const globalDiff = Math.abs(allIncome - kpiIncome);
  const lines = [
    '全年 ' + totalRows.value + ' 行 / 12 期 · 收入合计 ' + money(allIncome) + ' · 指标卡 ' + money(kpiIncome) + ' · 差额 ' + money(globalDiff)
  ];
  let periodDiff = 0;
  if (activePeriod.value) {
    const dim = dimAll.value.filter((r) => r.period_name === activePeriod.value)[0] || {};
    const boards = boardNodesFor(activePeriod.value);
    const boardsIncome = boards.reduce((acc, r) => acc + Number(r.income || 0), 0);
    periodDiff = Math.abs(boardsIncome - Number(dim.income || 0));
    lines.push('当前期 ' + activePeriod.value + ' · 期间层 ' + (dim.row_cnt || 0) + ' 行 · 看板层收入 ' + money(boardsIncome) + ' · 差额 ' + money(periodDiff) + ' · 末层单据 ' + (activeBoard.value ? 1 : 0) + ' 行');
  } else {
    lines.push('未选期间：期间层按全年 12 期展示，选一期可复算该期 2 行与末层单据');
  }
  const ok = globalDiff <= 0.01 && (!activePeriod.value || periodDiff <= 0.01);
  return { lines, diff: Math.max(globalDiff, periodDiff), flag: ok ? '校验通过' : '差额超 0.01' }
});

const saveStateTone = computed(() => {
  if (saveState.value.indexOf('已落库') === 0) return 'is-ok'
  if (saveState.value.indexOf('未落库') === 0) return 'is-warn'
  return 'is-idle'
});

const docSnap = computed(() => {
  const row = docNode.value;
  if (!row) return []
  return [
    { layer: '指标', node: metricName(activeMetric.value), value: formatMetric(activeMetric.value, (kpiMap.value[activeMetric.value] || {}).metric_value), note: '区① 指标卡带选中项' },
    { layer: '期间', node: row.period_name, value: '2 行看板', note: '区③ 期间层节点' },
    { layer: '看板', node: row.board_name, value: money(row.income), note: '看板层该期 2 行之一' },
    { layer: '报表行', node: '单据 ' + row.doc_id, value: money(row.gross), note: 'M44 单行四值（本页报表行层）' },
    { layer: '单据', node: row.board_name, value: num2(row.turnover), note: '单据详情只读模态承载末层' }
  ]
});

const cellClass = (key, row) => {
  if (key === 'diff_rate' && Number(row.diff_rate || 0) > 4) return 'is-bad'
  if (key === 'risk' && Number(row.risk || 0) > 40000) return 'is-warn'
  return ''
};

const loadAll = async () => {
  loading.value = true;
  error.value = '';
  try {
    const [kpi, dim, layer, views] = await Promise.all([
      call(SVC.kpi, { page: 1, perPage: 500, period: 'ALL', metric: 'ALL' }),
      call(SVC.dim, { page: 1, perPage: 500, metrics: 'income,gross,risk' }),
      call(SVC.layer, { page: 1, perPage: 500, layer: 'period' }),
      call(SVC.saveView, { page: 1, perPage: 500 })
    ]);
    kpiRows.value = pickRows(kpi);
    dimSource.value = pickRows(dim);
    layerSource.value = pickRows(layer);
    viewRows.value = pickRows(views);
    const periods = periodNodes.value;
    if (!activePeriod.value && periods.length) {
      activePeriod.value = periods[periods.length - 1].period_name;
      activeBoard.value = boardNodesFor(activePeriod.value)[0] || null;
    }
    collectViews();
  } catch (e) {
    error.value = '数据加载失败：' + (e && e.message ? e.message : '未知原因');
  } finally {
    loading.value = false;
    await nextTick();
    initDrag();
  }
};

const reloadViews = async () => {
  try {
    const views = await call(SVC.saveView, { page: 1, perPage: 500 });
    viewRows.value = pickRows(views);
    collectViews();
  } catch (e) {
    saveState.value = '未落库（回读失败，视图仍在会话内存）';
  }
};

const drillLayer = async (layerKey, params) => {
  const my = ++reqSeq;
  layerError.value = '';
  try {
    const payload = await call(SVC.layer, Object.assign({ page: 1, perPage: 500, layer: layerKey }, params || {}));
    if (my !== reqSeq) return
    const rows = pickRows(payload);
    if (rows.length) layerSource.value = rows;
  } catch (e) {
    if (my !== reqSeq) return
    const msg = String((e && e.message) || '');
    layerError.value = msg.indexOf('403') >= 0 || msg.indexOf('无权') >= 0
      ? '无权查看该期间，已保留上一层'
      : '该层取数失败：' + (msg || '未知原因');
  }
};

const enterMetric = (m) => {
  activeMetric.value = m.key;
  activePeriod.value = '';
  activeBoard.value = null;
  docNode.value = null;
  activeTab.value = 'period';
  drillLayer('period', { metric: m.key });
};

const drillToPeriod = (p) => {
  activePeriod.value = p.period_name;
  const first = boardNodesFor(p.period_name)[0] || null;
  activeBoard.value = first;
  docNode.value = null;
  activeTab.value = 'board';
  drillLayer('board', { period: p.period_name });
};

const drillToBoard = (b) => {
  activeBoard.value = b;
  activePeriod.value = b.period_name;
  docNode.value = null;
  activeTab.value = 'row';
  drillLayer('row', { period: b.period_name, boardName: b.board_name, rowId: b.doc_id });
};

const openDoc = (row) => {
  if (!row) return
  docNode.value = row;
  docVisible.value = true;
};

const backTo = (i) => {
  if (i <= 0) {
    activePeriod.value = '';
    activeBoard.value = null;
    docNode.value = null;
    activeTab.value = 'period';
    drillLayer('period', { metric: activeMetric.value });
    return
  }
  if (i === 1) {
    activeBoard.value = null;
    docNode.value = null;
    activeTab.value = 'period';
    drillLayer('board', { period: activePeriod.value });
    return
  }
  if (i === 2) {
    docNode.value = null;
    docVisible.value = false;
    activeTab.value = 'board';
    return
  }
  docNode.value = null;
  docVisible.value = false;
};

const retryLayer = () => {
  drillLayer(activeTab.value === 'board' ? 'board' : activeTab.value === 'row' ? 'row' : 'period', { period: activePeriod.value });
};

const onTabChange = (name) => {
  if (name === 'board') {
    if (!activePeriod.value && periodNodes.value.length) {
      activePeriod.value = periodNodes.value[0].period_name;
    }
  }
  if (name === 'row' && !activeBoard.value) {
    activeBoard.value = boardList.value[0] || null;
    if (activeBoard.value) activePeriod.value = activeBoard.value.period_name;
  }
};

const switchWindow = (key) => {
  windowKey.value = key;
  page.value = 1;
  const periods = periodNodes.value;
  if (!periods.length) {
    activePeriod.value = '';
    activeBoard.value = null;
    return
  }
  if (!activePeriod.value || !periods.some((p) => p.period_name === activePeriod.value)) {
    activePeriod.value = periods[periods.length - 1].period_name;
  }
  activeBoard.value = boardNodesFor(activePeriod.value)[0] || null;
};

const onPage = (p) => {
  page.value = p;
};

const dropMetric = (index, key) => {
  if (!METRIC_META[key]) return
  const exist = slots.value.findIndex((s) => s.metric === key);
  if (exist === index) {
    ElMessage.info('该指标已在槽 ' + (index + 1) + '，已合并');
    return
  }
  if (exist >= 0) {
    ElMessage.warning('该指标已在槽 ' + (exist + 1) + '，未重复放入');
    return
  }
  slots.value[index].metric = key;
};
const clearSlot = (i) => {
  slots.value[i].metric = '';
};
const keyboardSlot = (i) => {
  if (slots.value[i].metric) {
    ElMessage.info('槽 ' + (i + 1) + ' 已有 ' + metricName(slots.value[i].metric) + '，可先移除');
    return
  }
  const next = poolMetrics.value[0];
  if (next) dropMetric(i, next.key);
};

const initDrag = () => {
  if (typeof window === 'undefined' || !window.Sortable && !Sortable) return
  sortables.splice(0).forEach((s) => {
    try { s.destroy(); } catch (e) { /* noop */ }
  });
  if (poolRef.value) {
    sortables.push(Sortable.create(poolRef.value, {
      group: { name: 'rd-metrics', pull: 'clone', put: false },
      sort: false,
      animation: 150,
      ghostClass: 'rd-ghost'
    }));
  }
  slotRefs.value.forEach((el, i) => {
    if (!el || !el.nodeType) return
    sortables.push(Sortable.create(el, {
      group: { name: 'rd-metrics', pull: true, put: true },
      sort: false,
      animation: 150,
      ghostClass: 'rd-ghost',
      onAdd(evt) {
        const key = evt.item ? evt.item.getAttribute('data-metric') : '';
        if (evt.item && evt.item.parentNode) evt.item.parentNode.removeChild(evt.item);
        if (key) dropMetric(i, key);
      }
    }));
  });
};
const destroyDrag = () => {
  sortables.splice(0).forEach((s) => {
    try { s.destroy(); } catch (e) { /* noop */ }
  });
};

const parseGraph = (text) => {
  const s = String(text || '');
  const at = s.indexOf(MARK);
  if (at < 0) return { base: s, views: [] }
  const base = s.slice(0, at);
  try {
    const arr = JSON.parse(s.slice(at + MARK.length).trim());
    return { base, views: Array.isArray(arr) ? arr : [] }
  } catch (e) {
    return { base: s, views: [] }
  }
};
const collectViews = () => {
  const out = [];
  viewRows.value.forEach((r) => {
    parseGraph(r.graph_json).views.forEach((v, i) => {
      out.push(Object.assign({}, v, { uid: r.id + '-' + i, board: r.board_name, period: r.period_name, targetId: r.id }));
    });
  });
  pendingViews.value.forEach((v, i) => {
    out.push(Object.assign({}, v, { uid: 'mem-' + i }));
  });
  savedViews.value = out.slice(0, 24);
};
const pathKeys = () => crumbs.value.map((c) => c.layer + ':' + c.label);
const pickTargetRow = () => {
  if (activeBoard.value && activeBoard.value.doc_id) {
    const t = viewRows.value.filter((r) => String(r.id) === String(activeBoard.value.doc_id))[0];
    if (t) return t
  }
  if (activePeriod.value) {
    const b = boardNodesFor(activePeriod.value)[0];
    if (b && b.doc_id) {
      const t = viewRows.value.filter((r) => String(r.id) === String(b.doc_id))[0];
      if (t) return t
    }
  }
  return viewRows.value[0] || null
};
const makeView = (target) => ({
  name: viewName.value.trim(),
  board: target.board_name,
  period: target.period_name,
  metrics: filledSlots.value.map((s) => s.metric),
  path: pathKeys(),
  window: windowKey.value,
  savedAt: new Date().toISOString().slice(0, 19).replace('T', ' ')
});
const saveView = async () => {
  if (!viewName.value.trim()) {
    ElMessage.warning('先填视图名再保存');
    return
  }
  const target = pickTargetRow();
  if (!target) {
    saveState.value = '未落库（目标看板行不可定位）';
    ElMessage.warning('目标看板行不可定位，未写入');
    return
  }
  const view = makeView(target);
  const parsed = parseGraph(target.graph_json);
  const views = parsed.views.slice();
  const idx = views.findIndex((v) => v.name === view.name);
  if (idx >= 0) views[idx] = view;
  else views.push(view);
  const merged = parsed.base + '\n' + MARK + JSON.stringify(views);
  saving.value = true;
  try {
    await putRow(target.id, {
      board_name: target.board_name,
      period_name: target.period_name,
      income_amount: target.income,
      gross_profit: target.gross,
      turnover_rate: target.turnover,
      risk_amount: target.risk,
      graph_json: merged
    });
    const hit = viewRows.value.filter((r) => String(r.id) === String(target.id))[0];
    if (hit) hit.graph_json = merged;
    await reloadViews();
    saveState.value = '已落库 · ' + target.board_name + ' / ' + target.period_name;
    ElMessage.success('视图已写入看板配置');
  } catch (e) {
    const msg = String((e && e.message) || '');
    pendingViews.value.push(Object.assign({}, view, { board: target.board_name, period: target.period_name, targetId: target.id, fallback: msg }));
    collectViews();
    saveState.value = msg.indexOf('403') >= 0 || msg.indexOf('无权') >= 0
      ? '未落库（无修改权限，仅会话内存 + 导出）'
      : '未落库（写入失败，仅会话内存 + 导出）';
    ElMessage.warning('写入未成功，已降级为会话内存 + 导出');
  } finally {
    saving.value = false;
  }
};

const readViews = async () => {
  await reloadViews();
  readVisible.value = true;
};
const applyView = (v) => {
  if (!v) return
  const picked = (v.metrics || []).filter((k) => METRIC_META[k]).slice(0, 3);
  slots.value = [
    { key: 'slot-1', metric: picked[0] || '' },
    { key: 'slot-2', metric: picked[1] || '' },
    { key: 'slot-3', metric: picked[2] || '' }
  ];
  if (picked.length) activeMetric.value = picked[0];
  windowKey.value = v.window || 'all';
  activePeriod.value = v.period || '';
  const boards = activePeriod.value ? boardNodesFor(activePeriod.value) : [];
  activeBoard.value = boards.filter((b) => b.board_name === v.board)[0] || boards[0] || null;
  activeTab.value = 'period';
  docNode.value = null;
  readVisible.value = false;
  nextTick(() => initDrag());
};

const buildExport = () => {
  const target = pickTargetRow();
  return {
    page: 'report-drill',
    exportedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
    window: windowKey.value,
    metrics: filledSlots.value.map((s) => s.metric),
    path: pathKeys(),
    board: target ? target.board_name : '',
    period: activePeriod.value,
    drill_views: savedViews.value.map((v) => ({ name: v.name, metrics: v.metrics, path: v.path, window: v.window, savedAt: v.savedAt }))
  }
};
const openExport = () => {
  exportJson.value = JSON.stringify(buildExport(), null, 2);
  exportVisible.value = true;
};
const downloadJson = () => {
  const text = exportJson.value || JSON.stringify(buildExport(), null, 2);
  const url = 'data:application/json;charset=utf-8,' + encodeURIComponent(text);
  const name = 'report-drill-view-' + Date.now() + '.json';
  if (typeof window !== 'undefined' && typeof window.__HC_DOWNLOAD__ === 'function') {
    window.__HC_DOWNLOAD__(url, {}, name);
    return
  }
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(text).then(
      () => ElMessage.success('浏览器不支持下载，已复制 JSON'),
      () => ElMessage.warning('复制失败，请手动选择文本')
    );
  }
};

onMounted(loadAll);
onBeforeUnmount(destroyDrag);

return (_ctx, _cache) => {
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[14] || (_cache[14] = createElementVNode("span", { class: "rd-band__title" }, "指标卡带 · 六指标口径", -1)),
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(anchorText.value) + " · 指标池可拖入分析槽，点卡进入该指标期间层", 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(metrics.value, (m) => {
          return (openBlock(), createElementBlock("button", {
            key: m.key,
            type: "button",
            class: normalizeClass(["rd-card", ['rd-card--' + m.tone, { 'is-on': activeMetric.value === m.key }]]),
            onClick: $event => (enterMetric(m))
          }, [
            createElementVNode("span", _hoisted_7, toDisplayString(m.name), 1),
            createElementVNode("strong", _hoisted_8, toDisplayString(m.display), 1),
            createElementVNode("span", _hoisted_9, toDisplayString(m.caliber), 1),
            createElementVNode("span", _hoisted_10, toDisplayString(m.rows) + " 行 · " + toDisplayString(m.periods) + " 期", 1)
          ], 10, _hoisted_6))
        }), 128))
      ])
    ]),
    createElementVNode("section", _hoisted_11, [
      createElementVNode("aside", _hoisted_12, [
        _cache[15] || (_cache[15] = createElementVNode("div", { class: "rd-side__hd" }, [
          createElementVNode("span", { class: "rd-side__title" }, "分析槽"),
          createElementVNode("span", { class: "rd-side__hint" }, "3 槽 · 拖入即重算")
        ], -1)),
        createElementVNode("div", _hoisted_13, [
          (openBlock(), createElementBlock(Fragment, null, renderList(windows, (w) => {
            return createElementVNode("button", {
              key: w.key,
              type: "button",
              class: normalizeClass(["rd-chip", { 'is-on': windowKey.value === w.key }]),
              onClick: $event => (switchWindow(w.key))
            }, toDisplayString(w.label), 11, _hoisted_14)
          }), 64))
        ]),
        createElementVNode("div", {
          ref_key: "poolRef",
          ref: poolRef,
          class: "rd-pool"
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(poolMetrics.value, (m) => {
            return (openBlock(), createElementBlock("span", {
              key: m.key,
              class: "rd-token",
              "data-metric": m.key
            }, toDisplayString(m.name), 9, _hoisted_15))
          }), 128)),
          (!poolMetrics.value.length)
            ? (openBlock(), createElementBlock("span", _hoisted_16, "六指标都在槽内"))
            : createCommentVNode("", true)
        ], 512),
        createElementVNode("div", _hoisted_17, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(slots.value, (slot, i) => {
            return (openBlock(), createElementBlock("div", {
              key: slot.key,
              class: normalizeClass(["rd-slot", { 'is-filled': !!slot.metric }])
            }, [
              createElementVNode("div", _hoisted_18, [
                createElementVNode("span", null, "槽 " + toDisplayString(i + 1), 1),
                (slot.metric)
                  ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      type: "button",
                      class: "rd-link",
                      onClick: $event => (clearSlot(i))
                    }, "移除", 8, _hoisted_19))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("div", {
                ref_for: true,
                ref: (el) => setSlotRef(el, i),
                class: "rd-slot__drop",
                tabindex: "0",
                role: "button",
                "aria-label": '分析槽 ' + (i + 1) + '，回车放入指标',
                onKeydown: withKeys(withModifiers($event => (keyboardSlot(i)), ["prevent"]), ["enter"])
              }, [
                (slot.metric)
                  ? (openBlock(), createElementBlock("span", _hoisted_21, toDisplayString(metricName(slot.metric)), 1))
                  : (openBlock(), createElementBlock("span", _hoisted_22, "拖入指标 / 回车放入"))
              ], 40, _hoisted_20)
            ], 2))
          }), 128))
        ]),
        createElementVNode("p", _hoisted_23, toDisplayString(slotTip.value), 1)
      ]),
      createElementVNode("div", _hoisted_24, [
        createElementVNode("div", _hoisted_25, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "rd-main__title" }, "维度明细 · 统计期间 × 分析槽", -1)),
          createElementVNode("span", _hoisted_26, toDisplayString(dimRows.value.length) + " 期 · 每页 10 条", 1)
        ]),
        createVNode(_component_el_table, {
          data: pagedDim.value,
          size: "small",
          border: "",
          class: "rd-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "period_name",
              label: "统计期间",
              width: "110"
            }),
            (openBlock(true), createElementBlock(Fragment, null, renderList(filledSlots.value, (slot) => {
              return (openBlock(), createBlock(_component_el_table_column, {
                key: slot.key,
                label: metricName(slot.metric),
                "min-width": "132"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: normalizeClass(cellClass(slot.metric, row))
                  }, toDisplayString(formatMetric(slot.metric, row[slot.metric])), 3)
                ]),
                _: 2
              }, 1032, ["label"]))
            }), 128)),
            createVNode(_component_el_table_column, {
              prop: "row_cnt",
              label: "行数",
              width: "70"
            }),
            createVNode(_component_el_table_column, {
              label: "下钻",
              width: "92"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("button", {
                  type: "button",
                  class: "rd-link",
                  onClick: $event => (drillToPeriod(row))
                }, "看板层", 8, _hoisted_27)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"]),
        createElementVNode("div", _hoisted_28, [
          createVNode(_component_el_pagination, {
            layout: "total, prev, pager, next",
            total: dimRows.value.length,
            "page-size": 10,
            "current-page": page.value,
            onCurrentChange: onPage
          }, null, 8, ["total", "current-page"])
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_29, [
      createElementVNode("div", _hoisted_30, [
        _cache[17] || (_cache[17] = createElementVNode("span", { class: "rd-crumb__hd" }, "下钻路径", -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(crumbs.value, (c, i) => {
          return (openBlock(), createElementBlock(Fragment, {
            key: 'crumb-' + i
          }, [
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["rd-crumb__item", { 'is-on': i === crumbs.value.length - 1 }]),
              onClick: $event => (backTo(i))
            }, toDisplayString(c.label), 11, _hoisted_31),
            (i < crumbs.value.length - 1)
              ? (openBlock(), createElementBlock("i", _hoisted_32, "/"))
              : createCommentVNode("", true)
          ], 64))
        }), 128)),
        (loading.value)
          ? (openBlock(), createElementBlock("span", _hoisted_33, "取数中"))
          : createCommentVNode("", true),
        (layerError.value)
          ? (openBlock(), createElementBlock("span", _hoisted_34, toDisplayString(layerError.value), 1))
          : createCommentVNode("", true),
        (layerError.value)
          ? (openBlock(), createElementBlock("button", {
              key: 2,
              type: "button",
              class: "rd-link",
              onClick: retryLayer
            }, "重试"))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", {
        class: normalizeClass(["rd-recalc", { 'is-bad': recalc.value.diff > 0.01 }])
      }, [
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "rd-recalc__title" }, "复算校验", -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(recalc.value.lines, (line, i) => {
          return (openBlock(), createElementBlock("span", {
            key: 'recalc-' + i,
            class: "rd-recalc__line"
          }, toDisplayString(line), 1))
        }), 128)),
        createElementVNode("span", _hoisted_35, toDisplayString(recalc.value.flag), 1)
      ], 2),
      createVNode(_component_el_tabs, {
        modelValue: activeTab.value,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((activeTab).value = $event)),
        class: "rd-tabs",
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            label: '期间层 ' + periodNodes.value.length,
            name: "period"
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_36, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(periodNodes.value, (p) => {
                  return (openBlock(), createElementBlock("button", {
                    key: p.node_key,
                    type: "button",
                    class: normalizeClass(["rd-node", { 'is-on': activePeriod.value === p.period_name }]),
                    onClick: $event => (drillToPeriod(p))
                  }, [
                    createElementVNode("span", _hoisted_38, toDisplayString(p.period_name), 1),
                    createElementVNode("span", _hoisted_39, toDisplayString(money(p.income)), 1),
                    createElementVNode("span", _hoisted_40, toDisplayString(p.row_cnt) + " 行看板", 1)
                  ], 10, _hoisted_37))
                }), 128)),
                (!periodNodes.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_41, [
                      _cache[19] || (_cache[19] = createElementVNode("span", null, "该时间窗没有经营报表", -1)),
                      createElementVNode("button", {
                        type: "button",
                        class: "rd-link",
                        onClick: _cache[0] || (_cache[0] = $event => (switchWindow('all')))
                      }, "清除时间窗")
                    ]))
                  : createCommentVNode("", true)
              ])
            ]),
            _: 1
          }, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '看板层 ' + boardList.value.length,
            name: "board"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table, {
                data: boardList.value,
                size: "small",
                border: "",
                class: "rd-table",
                "row-key": "node_key"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "period_name",
                    label: "统计期间",
                    width: "100"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "board_name",
                    label: "看板名称",
                    "min-width": "190"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "收入",
                    width: "132"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(money(row.income)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "毛利",
                    width: "124"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(money(row.gross)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "周转",
                    width: "82"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(num2(row.turnover)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "风险",
                    width: "124"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(money(row.risk)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "下钻",
                    width: "92"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("button", {
                        type: "button",
                        class: "rd-link",
                        onClick: $event => (drillToBoard(row))
                      }, "报表行", 8, _hoisted_42)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"]),
              (!boardList.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_43, [
                    _cache[20] || (_cache[20] = createElementVNode("span", null, "该期间没有可下钻的看板行", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "rd-link",
                      onClick: _cache[1] || (_cache[1] = $event => (switchWindow('all')))
                    }, "切回全年")
                  ]))
                : createCommentVNode("", true)
            ]),
            _: 1
          }, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '报表行 ' + (activeBoard.value ? 1 : 0),
            name: "row"
          }, {
            default: withCtx(() => [
              (activeBoard.value)
                ? (openBlock(), createElementBlock("div", _hoisted_44, [
                    createVNode(_component_el_descriptions, {
                      column: 2,
                      border: "",
                      size: "small"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_descriptions_item, { label: "单据主键" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(activeBoard.value.doc_id), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "看板名称" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(activeBoard.value.board_name), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "统计期间" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(activeBoard.value.period_name), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "收入金额" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(money(activeBoard.value.income)), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "毛利" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(money(activeBoard.value.gross)), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "库存周转" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(num2(activeBoard.value.turnover)), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "往来风险" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(money(activeBoard.value.risk)), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "看板配置长度" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(activeBoard.value.graph_len) + " 字", 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createElementVNode("div", _hoisted_45, [
                      _cache[21] || (_cache[21] = createElementVNode("span", { class: "rd-side__tip" }, "报表行 = 该 M44 看板行的四值；再下一层为单据详情（只读模态）。", -1)),
                      createElementVNode("button", {
                        type: "button",
                        class: "rd-btn",
                        onClick: _cache[2] || (_cache[2] = $event => (openDoc(activeBoard.value)))
                      }, "单据详情")
                    ])
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_46, [
                    _cache[22] || (_cache[22] = createElementVNode("span", null, "在看板层选一行，展开报表行", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "rd-link",
                      onClick: _cache[3] || (_cache[3] = $event => (activeTab.value = 'board'))
                    }, "去看板层")
                  ]))
            ]),
            _: 1
          }, 8, ["label"])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    createElementVNode("section", _hoisted_47, [
      createElementVNode("div", _hoisted_48, [
        createElementVNode("div", _hoisted_49, [
          _cache[23] || (_cache[23] = createElementVNode("span", { class: "rd-band__title" }, "下钻视图", -1)),
          createElementVNode("span", {
            class: normalizeClass(["rd-views__state", saveStateTone.value])
          }, toDisplayString(saveState.value || '未保存'), 3)
        ]),
        createElementVNode("div", _hoisted_50, [
          createVNode(_component_el_input, {
            modelValue: viewName.value,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((viewName).value = $event)),
            class: "rd-views__input",
            placeholder: "视图名，如 财务主管-毛利复盘",
            clearable: ""
          }, null, 8, ["modelValue"]),
          createElementVNode("button", {
            type: "button",
            class: "rd-btn",
            disabled: saving.value,
            onClick: saveView
          }, toDisplayString(saving.value ? '保存中' : '保存视图'), 9, _hoisted_51),
          createElementVNode("button", {
            type: "button",
            class: "rd-btn rd-btn--ghost",
            onClick: readViews
          }, "回读"),
          createElementVNode("button", {
            type: "button",
            class: "rd-btn rd-btn--ghost",
            onClick: openExport
          }, "导出 JSON")
        ]),
        createElementVNode("div", _hoisted_52, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(savedViews.value, (v) => {
            return (openBlock(), createElementBlock("button", {
              key: v.uid,
              type: "button",
              class: "rd-chip rd-chip--view",
              onClick: $event => (applyView(v))
            }, toDisplayString(v.name) + " · " + toDisplayString(v.period || '全年'), 9, _hoisted_53))
          }), 128)),
          (!savedViews.value.length)
            ? (openBlock(), createElementBlock("span", _hoisted_54, "还没有保存的视图，填名字后保存即写入看板配置"))
            : createCommentVNode("", true)
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: docVisible.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((docVisible).value = $event)),
      title: "单据详情",
      width: "80%",
      top: "5vh",
      class: "rd-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "rd-btn rd-btn--ghost",
          onClick: _cache[6] || (_cache[6] = $event => (docVisible.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        (docNode.value)
          ? (openBlock(), createElementBlock("div", _hoisted_55, [
              createVNode(_component_el_descriptions, {
                column: 2,
                border: "",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "单据主键" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(docNode.value.doc_id), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "看板名称" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(docNode.value.board_name), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "统计期间" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(docNode.value.period_name), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "收入金额" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(money(docNode.value.income)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "毛利" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(money(docNode.value.gross)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "库存周转" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(num2(docNode.value.turnover)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "往来风险" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(money(docNode.value.risk)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "看板配置长度" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(docNode.value.graph_len) + " 字", 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createVNode(_component_el_table, {
                data: docSnap.value,
                size: "small",
                border: "",
                class: "rd-table rd-table--snap"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "layer",
                    label: "层级",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "node",
                    label: "节点",
                    "min-width": "200"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "value",
                    label: "值",
                    "min-width": "160"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "note",
                    label: "说明",
                    "min-width": "220"
                  })
                ]),
                _: 1
              }, 8, ["data"])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: exportVisible.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((exportVisible).value = $event)),
      title: "导出预览",
      width: "820px"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "rd-btn",
          onClick: downloadJson
        }, "下载 JSON"),
        createElementVNode("button", {
          type: "button",
          class: "rd-btn rd-btn--ghost",
          onClick: _cache[9] || (_cache[9] = $event => (exportVisible.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_56, [
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "rd-side__tip" }, "导出内容 = 当前槽位指标 + 下钻路径 + 时间窗 + 已保存视图；不写库。", -1)),
          createVNode(_component_el_input, {
            modelValue: exportJson.value,
            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((exportJson).value = $event)),
            type: "textarea",
            rows: 14,
            readonly: "",
            class: "rd-export__box"
          }, null, 8, ["modelValue"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: readVisible.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((readVisible).value = $event)),
      title: "视图回读",
      width: "900px"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "rd-btn rd-btn--ghost",
          onClick: _cache[12] || (_cache[12] = $event => (readVisible.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createVNode(_component_el_table, {
          data: savedViews.value,
          size: "small",
          border: "",
          class: "rd-table",
          "row-key": "uid"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "name",
              label: "视图名",
              "min-width": "160"
            }),
            createVNode(_component_el_table_column, {
              prop: "period",
              label: "期间",
              width: "100"
            }),
            createVNode(_component_el_table_column, {
              prop: "window",
              label: "时间窗",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              label: "指标",
              "min-width": "180"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString((row.metrics || []).map((k) => metricName(k)).join(' / ')), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "savedAt",
              label: "保存时间",
              width: "180"
            }),
            createVNode(_component_el_table_column, {
              label: "应用",
              width: "90"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("button", {
                  type: "button",
                  class: "rd-link",
                  onClick: $event => (applyView(row))
                }, "应用", 8, _hoisted_57)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"]),
        (!savedViews.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_58, [
              _cache[25] || (_cache[25] = createElementVNode("span", null, "还没有可回读的视图", -1)),
              createElementVNode("button", {
                type: "button",
                class: "rd-link",
                onClick: _cache[11] || (_cache[11] = $event => (readVisible.value = false))
              }, "关闭")
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};

export { _sfc_main as Page, _sfc_main as default };
