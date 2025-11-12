// cuon-utils.js
function initShaders(gl, vshader, fshader) {
  // Tạo shader đỉnh (vertex shader)
  var vertexShader = gl.createShader(gl.VERTEX_SHADER);
  gl.shaderSource(vertexShader, vshader);
  gl.compileShader(vertexShader);
  if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
    console.log(
      "Lỗi biên dịch vertex shader: " + gl.getShaderInfoLog(vertexShader)
    );
    return false;
  }

  // Tạo shader mảnh (fragment shader)
  var fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(fragmentShader, fshader);
  gl.compileShader(fragmentShader);
  if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)) {
    console.log(
      "Lỗi biên dịch fragment shader: " + gl.getShaderInfoLog(fragmentShader)
    );
    return false;
  }

  // Tạo chương trình WebGL
  var program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.log(
      "Lỗi liên kết chương trình WebGL: " + gl.getProgramInfoLog(program)
    );
    return false;
  }

  gl.useProgram(program);
  gl.program = program;
  return true;
}
