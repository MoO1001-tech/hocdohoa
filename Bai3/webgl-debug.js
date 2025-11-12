// webgl-debug.js
function WebGLDebugUtils() {}

WebGLDebugUtils.makeDebugContext = function (gl) {
  var throwOnGLError = function (err, funcName, args) {
    throw new Error("WebGL error: " + glEnumToString(err) + " in " + funcName);
  };

  var glEnumToString = function (value) {
    for (var key in gl) {
      if (gl[key] === value) return key;
    }
    return "UNKNOWN_ENUM (0x" + value.toString(16) + ")";
  };

  var wrapper = {};
  for (var prop in gl) {
    if (typeof gl[prop] === "function") {
      wrapper[prop] = (function (fnName) {
        return function () {
          var result = gl[fnName].apply(gl, arguments);
          var err = gl.getError();
          if (err !== gl.NO_ERROR) {
            throwOnGLError(err, fnName, arguments);
          }
          return result;
        };
      })(prop);
    } else {
      wrapper[prop] = gl[prop];
    }
  }
  return wrapper;
};
