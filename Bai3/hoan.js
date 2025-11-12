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
 canvas.onmousedown = function(ev) { 
	click(ev, gl, canvas, a_Postion); 
 };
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
var g_points = [];
function click(ev, gl, canvas, a_Postion) {
	// Lấy vị trí nhấp chuột và lưu trữ vào mảng
	var x = ev.clientX; var y = ev.clientY; 
	var rect = ev.target.getBoundingClientRect() ;
	x = ((x - rect.left) - canvas.width/2)/(canvas.width/2);
	y = (canvas.height/2 - (y - rect.top))/(canvas.height/2);
	g_points.push(x); g_points.push(y);
	gl.clear(gl.COLOR_BUFFER_BIT); //xóa canvas
	//với mỗi vị trí lưu trữ, vẽ từng điểm
	var len = g_points.length;
	for(var i = 0; i < len; i += 2) {
		gl.vertexAttrib3f(a_Postion, g_points[i], g_points[i+1], 0.0);
		gl.drawArrays(gl.POINTS, 0, 1);  
	}
}
