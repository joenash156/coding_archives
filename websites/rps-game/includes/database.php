<?php
  // Create database connection.
  $db_host = "localhost";
  $db_username = "root";
  $db_password = "";
  $db_name = "rpsgame_db";

  // $conn = mysqli_connect($db_host, $db_username, $db_password, $db_name);
  $conn = new mysqli($db_host, $db_username, $db_password, $db_name);

  // Check connection
  if ($conn->connect_error) {
    die("Connection failed: " . mysqli_connect_error());
  }
  // else {
  //   echo "<p class='bg-gray-100 text-green-600 fixed bottom-0'>Connected successfully!</p>";
  // }
?>