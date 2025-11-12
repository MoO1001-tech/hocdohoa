var VSHADER_SOURCE =   
  'attribute vec4 a_Postion;\n'+
  'uniform float  u_Sx;\n'+ 
  'uniform float  u_Sy;\n'+ 
  'uniform vec4  u_tran;\n'+ 
  'void main() {\n' +
  '  gl_Position.x = a_Postion.x*u_Sx + u_tran.x;\n' +    
  '  gl_Position.y = a_Postion.y*u_Sy + u_tran.y;\n' +    
  '  gl_Position.z = a_Postion.z ;\n' +    
  '  gl_Position.w = 1.0;\n' +    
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
 var g_point = [];
 var step = 3.14 / 6.0;
 var i;
 var angle, r;
 for (i = 0; i < 12; ++i) {
	r = (i % 2 == 0 ? 0.5 : 1.0);
	angle = i * step;
	g_point.push(r * Math.cos(angle));
	g_point.push(r * Math.sin(angle));
 }
 gl.clearColor(0.0, 0.5, 0.0, 1.0);
 gl.clear (gl.COLOR_BUFFER_BIT);
 var a_Postion = gl.getAttribLocation(gl.program, 'a_Postion');
 var u_color = gl.getUniformLocation(gl.program, 'u_color');
 var u_tran = gl.getUniformLocation(gl.program, 'u_tran');
 var u_Sx = gl.getUniformLocation(gl.program, 'u_Sx');
 var u_Sy = gl.getUniformLocation(gl.program, 'u_Sy');
 var Bom  = gl.createBuffer();
 gl.bindBuffer(gl.ARRAY_BUFFER, Bom);
 gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g_point),gl.STATIC_DRAW);
 gl.vertexAttribPointer(a_Postion, 2, gl.FLOAT, false, 0, 0);
 gl.enableVertexAttribArray(a_Postion);
 ve.onclick = function (ev){
	var r = myform.tdr.value;
	var g = myform.tdg.value;
	var b = myform.tdb.value;
	gl.uniform4f(u_color, r, g, b, 1.0);
	gl.clearColor (0.0, 0.5, 0.0, 1.0);
	gl.clear (gl.COLOR_BUFFER_BIT);
	gl.drawArrays (gl.TRIANGLE_FAN, 0, 12);
 }
 gl.uniform4f(u_color, 1.0, 1.0, 0.0, 1.0);
 gl.uniform4f(u_tran, 0.5, 0.5, 0.0, 0.0);
 gl.uniform1f(u_Sx, 0.5);
 gl.uniform1f(u_Sy, 0.5);
 gl.clearColor(0.0, 0.5, 0.0, 1.0);
 gl.clear (gl.COLOR_BUFFER_BIT);
 gl.drawArrays(gl.TRIANGLE_FAN, 0, 12); 
}
