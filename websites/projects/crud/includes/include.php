<?php
  // Connect to database.

  $db_host = 'localhost';
  $db_username = 'root';
  $db_password = '';
  $db_name = 'crudoperation';
  // $connection = "";

  // $connection = mysqli_connect("sql301.infinityfree.com", "if0_38482788", "N99uWTHjkZrL9z", "if0_38482788_crudoperation");
  $connection = mysqli_connect($db_host, $db_username, $db_password, $db_name);

  if(!$connection) {
    echo "Connection fail";
  }
?>