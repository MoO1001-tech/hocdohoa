// webgl-utils.js
function getWebGLContext(canvas) {
  var gl =
    canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
  if (!gl) {
    alert("Không thể khởi tạo WebGL. Trình duyệt của bạn có thể không hỗ trợ.");
    return null;
  }
  return gl;
}
