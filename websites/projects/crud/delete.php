<?php
   session_start();

   // Connect to database.
   include("./includes/include.php");
 
   if(!isset($_SESSION["loggedin"]) || $_SESSION["loggedin"] !== true) {
     header("Location: login.php");
     exit();
   }

  // Check if delete button is clicked.

  if(isset($_GET["delete_id"])) {
    $d_id = $_GET["delete_id"];
    echo $d_id;

    // Delete query to delete details from database.

    $delete_query = "DELETE FROM crud WHERE id = $d_id";

    try {
      $d_result = mysqli_query($connection, $delete_query);
      echo "<script>alert('Details deleted successfully')</script>";
      echo "<script>window.open('display-info.php', '_self')</script>";
    }
    catch(mysqli_sql_exception) {
      echo '<p class="text-red-600 font-semibold text-lg">Failed to delete details!</p> <br>';
    }

  }

  mysqli_close($connection);
?>