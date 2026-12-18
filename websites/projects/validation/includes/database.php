<?php
  // Database Connection.

  $db_host = "localhost";
  $db_username = "root";
  $db_password = "";
  $db_name = "validation_form";
  $conn = "";

  $conn = mysqli_connect($db_host, $db_username, $db_password, $db_name);

  if(!$conn) {
    echo "Failed to connect to database!";
  }
  // else {
  //   echo "Connected successfully!";
  // }
?>