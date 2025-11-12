// cuon-matrix.js
function Matrix4(opt_src) {
  var i, s, d;
  if (
    opt_src &&
    typeof opt_src === "object" &&
    opt_src.hasOwnProperty("elements")
  ) {
    s = opt_src.elements;
    d = new Float32Array(16);
    for (i = 0; i < 16; ++i) d[i] = s[i];
    this.elements = d;
  } else {
    this.elements = new Float32Array(16);
    this.setIdentity();
  }
}

Matrix4.prototype.setIdentity = function () {
  var e = this.elements;
  e[0] = 1;
  e[4] = 0;
  e[8] = 0;
  e[12] = 0;
  e[1] = 0;
  e[5] = 1;
  e[9] = 0;
  e[13] = 0;
  e[2] = 0;
  e[6] = 0;
  e[10] = 1;
  e[14] = 0;
  e[3] = 0;
  e[7] = 0;
  e[11] = 0;
  e[15] = 1;
  return this;
};

Matrix4.prototype.setTranslate = function (x, y, z) {
  var e = this.elements;
  this.setIdentity();
  e[12] = x;
  e[13] = y;
  e[14] = z;
  return this;
};

Matrix4.prototype.setScale = function (x, y, z) {
  var e = this.elements;
  this.setIdentity();
  e[0] = x;
  e[5] = y;
  e[10] = z;
  return this;
};

Matrix4.prototype.setRotate = function (angle, x, y, z) {
  var e = this.elements;
  var rad = (Math.PI * angle) / 180.0;
  var s = Math.sin(rad);
  var c = Math.cos(rad);

  if (0 !== x && 0 === y && 0 === z) {
    // X-axis
    e[0] = 1;
    e[4] = 0;
    e[8] = 0;
    e[1] = 0;
    e[5] = c;
    e[9] = -s;
    e[2] = 0;
    e[6] = s;
    e[10] = c;
  } else if (0 === x && 0 !== y && 0 === z) {
    // Y-axis
    e[0] = c;
    e[4] = 0;
    e[8] = s;
    e[1] = 0;
    e[5] = 1;
    e[9] = 0;
    e[2] = -s;
    e[6] = 0;
    e[10] = c;
  } else if (0 === x && 0 === y && 0 !== z) {
    // Z-axis
    e[0] = c;
    e[4] = -s;
    e[8] = 0;
    e[1] = s;
    e[5] = c;
    e[9] = 0;
    e[2] = 0;
    e[6] = 0;
    e[10] = 1;
  } else {
    // arbitrary axis
    var len = Math.sqrt(x * x + y * y + z * z);
    if (len !== 1) {
      var rlen = 1 / len;
      x *= rlen;
      y *= rlen;
      z *= rlen;
    }
    var nc = 1 - c;
    var xy = x * y,
      yz = y * z,
      zx = z * x;
    var xs = x * s,
      ys = y * s,
      zs = z * s;

    e[0] = x * x * nc + c;
    e[4] = xy * nc - zs;
    e[8] = zx * nc + ys;
    e[1] = xy * nc + zs;
    e[5] = y * y * nc + c;
    e[9] = yz * nc - xs;
    e[2] = zx * nc - ys;
    e[6] = yz * nc + xs;
    e[10] = z * z * nc + c;
  }
  e[3] = e[7] = e[11] = 0;
  e[12] = e[13] = e[14] = 0;
  e[15] = 1;
  return this;
};
