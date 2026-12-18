<?php
  session_start();

  // Connect to database.
  include("./includes/include.php");

  if(!isset($_SESSION["loggedin"]) || $_SESSION["loggedin"] !== true) {
    header("Location: login.php");
    exit();
  }

  if($_SESSION['firstname']) {
    $firstname = $_SESSION['firstname'];
  }

  // Display details into inputs when edit button is clicked.

  if(isset($_GET["update_id"])) {
    $uid = $_GET["update_id"];
    // echo $uid;

    // Select query to fetch from database.

    $select_query = "SELECT * FROM crud WHERE id = $uid";
    try {
      $result = mysqli_query($connection, $select_query);
      $row = mysqli_fetch_assoc($result);
      $username = $row["username"];
      $email = $row["email"];
      $phone = $row["phone"];
      $place = $row["place"];
    }
    catch(mysqli_sql_exception) {
      echo "Update failed. Try again! <br>";
    }
    
  }

  // Update details in databse if update button is clicked after editing.

  if(isset($_POST["update"])) {

    // Check if all inputs are filled.

    if(!empty($_POST["username"]) && !empty($_POST["email"]) && !empty($_POST["phone"]) && !empty($_POST["place"])) {

      $u_username = filter_input(INPUT_POST, "username", FILTER_SANITIZE_SPECIAL_CHARS);
      $u_email = filter_input(INPUT_POST, "email", FILTER_SANITIZE_EMAIL);
      $u_phone = filter_input(INPUT_POST, "phone", FILTER_SANITIZE_SPECIAL_CHARS);
      $u_place = filter_input(INPUT_POST, "place", FILTER_SANITIZE_SPECIAL_CHARS);

      // Update query to update details in database.

      $update_query = "UPDATE crud SET username = '$u_username', email = '$u_email', phone = '$u_phone', place = '$u_place' WHERE id = $uid";

      try{
        $u_result = mysqli_query($connection, $update_query);
        // echo "<p class = 'text-green-600 font-semibold text-lg'>Details updated successfully! <br><br>";
        echo '<script>alert("Details updated successfully!")</script>';
        echo '<script>window.open("display-info.php", "_self")</script>';
      }
      catch(mysqli_sql_exception) {
        echo '<p class="text-red-600 font-semibold text-lg">Failed to update details. Please try again!</p> <br>';
      }

    }
    else {
      echo '<p class="text-red-600 font-semibold text-lg">Please input all fields to update details!</p> <br>';
    }
  }



  mysqli_close($connection);
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Update info</title>
  <link rel="stylesheet" href="tailwind.min.css">

  <link rel="stylesheet" href="./styles/fontawesome-free-6.7.2-web/css/all.min.css">
  <link rel="stylesheet" href="./styles/tailwind.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.1/css/all.min.css"/>

  <style>
    form {
      min-width: 400px;
    }
  </style>
</head>
<body class="flex flex-col justify-center items-center h-screen bg-gray-100">

  <header>
    <?php
      include('./includes/header.php');
    ?>
  </header>

  <form action="<?php htmlspecialchars($_SERVER["PHP_SELF"])?>" method="post" class="border py-4 px-6 shadow-md rounded-md bg-green-300">
    <p class="text-2xl">Edit details</p>
    <br>

    <label for="" class="text-green-900 font-semibold">Username: <span class="text-red-500 text-lg">*</span></label>
    <br>
    <input type="text" name="username" class="border px-2 py-1 outline-none rounded-md w-full mb-3 border-green-900" autocomplete="off" value="<?php echo "$username" ?>">
    <br>
    <label for="" class="text-green-900 font-semibold">Email: <span class="text-red-500 text-lg">*</span></label>
    <br>
    <input type="text" name="email" class="border px-2 py-1 outline-none rounded-md w-full mb-3 border-green-900" autocomplete="off" value="<?php echo "$email" ?>">
    <br>
    <label for="" class="text-green-900 font-semibold">Phone: <span class="text-red-500 text-lg">*</span></label>
    <br>
    <input type="text" name="phone" class="border px-2 py-1 outline-none rounded-md w-full mb-3 border-green-900" autocomplete="off" value="<?php echo "$phone" ?>">
    <br>
    <label for="" class="text-green-900 font-semibold">Place: <span class="text-red-500 text-lg">*</span></label>
    <br>
    <input type="text" name="place" class="border px-2 py-1 outline-none rounded-md w-full border-green-900" autocomplete="off" value="<?php echo "$place" ?>">
    <br><br>
    <input type="submit" value="Update" name="update" class="px-4 py-1 cursor-pointer bg-green-900 text-white rounded-md font-semibold">
  </form>
  
  <!-- <a href="display-info.php" class="text-blue-900 underline" target="_blank">display info</a> -->
<br>
</body>
</html>

</body>
</html>