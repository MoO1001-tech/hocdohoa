var VSHADER_SOURCE = 
  'attribute vec4 a_Postion;\n'+
  'attribute float a_size;\n'+
  'void main() {\n' +
  '  gl_Position = a_Postion;\n' +
  '  gl_PointSize = a_size;\n' + 
'}\n';
var FSHADER_SOURCE =
  'precision mediump float;\n'+
  'uniform vec4 u_color;\n'+
  'void main() {\n' +
  '  gl_FragColor = u_color;\n' +
  '}\n';
function main() {
 var canvas = document.getElementById('webgl');
 var gl = getWebGLContext(canvas);
 var ve = document.getElementById ("vediem"); 
 initShaders(gl, VSHADER_SOURCE, FSHADER_SOURCE );
 gl.clearColor(0.0, 0.5, 0.0, 1.0);
 gl.clear (gl.COLOR_BUFFER_BIT);
 var a_Postion = gl.getAttribLocation(gl.program, 'a_Postion');
 var a_size = gl.getAttribLocation (gl.program, 'a_size');
 var u_color = gl.getUniformLocation(gl.program, 'u_color');
 ve.onclick = function (ev){
	var x = myform.tdx.value;
	var y = myform.tdy.value;
	var r = myform.tdr.value;
	var g = myform.tdg.value;
	var b = myform.tdb.value;
	gl.vertexAttrib4f(a_Postion, x, y, 1.0, 1.0);
	gl.uniform4f(u_color, r, g, b, 1.0);
	gl.clearColor (0.0, 0.5, 0.0, 1.0);
	gl.clear (gl.COLOR_BUFFER_BIT);
	gl.drawArrays (gl.POINTS, 0, 1);
 }
 gl.uniform4f(u_color, 1.0, 0.0, 1.0, 1.0);
 gl.vertexAttrib3f(a_Postion, -0.97, -0.97, 1); 
 gl.vertexAttrib1f(a_size, 20.0);
 gl.clearColor(0.0, 0.5, 0.0, 1.0);
 gl.clear (gl.COLOR_BUFFER_BIT);
 gl.drawArrays(gl.POINTS, 0, 1); 
}
