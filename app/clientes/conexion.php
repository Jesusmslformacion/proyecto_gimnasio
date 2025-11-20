
<?php
$conexion = mysqli_connect("localhost","root","","inscripciones") or die("Problema de conexion");

mysqli_query($conexion,"INSERT INTO inscripciones(nombre,telefono,documentacion,correo,direccion,plandepago,observacion) VALUES 
('$_REQUEST[nombre]','$_REQUEST[telefono])','$_REQUEST[documentacion]','$_REQUEST[correo]','$_REQUEST[direccion]','$_REQUEST
[plandepago]', $_REQUEST[observacion]") or die("Problemas en el select " . mysqli_error($conexion));

mysqli_close($conexion);

header ('Location: index.html');









?>