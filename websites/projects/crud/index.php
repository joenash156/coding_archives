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

  // print_r($_SESSION);

  // Add to database if submit button is clicked.
  if(isset($_POST["submit"])) {

    // check if all fields are not empty.
    if(!empty($_POST["username"]) && !empty($_POST["email"]) && !empty($_POST["phone"]) && !empty($_POST["place"])) {

      $username = filter_input(INPUT_POST, "username", FILTER_SANITIZE_SPECIAL_CHARS);
      $email = filter_input(INPUT_POST, "email", FILTER_SANITIZE_EMAIL);
      $phone = filter_input(INPUT_POST, "phone", FILTER_SANITIZE_NUMBER_INT);
      $place = filter_input(INPUT_POST, "place", FILTER_SANITIZE_SPECIAL_CHARS);

      // MySQL query to insert into database.
      $insert_query = "INSERT INTO crud (username, email, phone, place) VALUES ('$username', '$email','$phone','$place')";

      try {
        $result = mysqli_query($connection, $insert_query);
        // echo '<p class="text-green-600 font-semibold text-lg">Details submitted successfully!</p> <br>';
        echo '<script>alert("Details submitted successfully!")</script>';
        echo '<script>window.open("index.php", "_self")</script>';
      }
      catch(mysqli_sql_exception) {
        echo '<p class="text-red-600 font-semibold text-lg">Failed to submit details. Please try again!</p> <br>';
      } 
    }
    // If no details filled in inputs.
    else {
      echo '<p class="text-red-600 font-semibold text-lg">Please input all fields to submit!</p> <br>';
    }
  }

  mysqli_close($connection);
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Crud Operation</title>
  <link rel="stylesheet" href="tailwind.min.css">

  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.1/css/all.min.css"/>
  <link rel="stylesheet" href="./styles/fontawesome-free-6.7.2-web/css/all.min.css">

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
  <p class="text-2xl">Student Details details</p>
  <br>

  <label for="" class="text-green-900 font-semibold">Username: <span class="text-red-500 text-lg">*</span></label>
  <br>
  <input type="text" name="username" class="border px-2 py-1 outline-none rounded-md w-full mb-3 border-green-900" placeholder="Enter your username">
  <br>
  <label for="" class="text-green-900 font-semibold">Email: <span class="text-red-500 text-lg">*</span></label>
  <br>
  <input type="text" name="email" class="border px-2 py-1 outline-none rounded-md w-full mb-3 border-green-900" placeholder="Enter your Email">
  <br>
  <label for="" class="text-green-900 font-semibold">Phone: <span class="text-red-500 text-lg">*</span></label>
  <br>
  <input type="text" name="phone" class="border px-2 py-1 outline-none rounded-md w-full mb-3 border-green-900" placeholder="Enter your Phone number">
  <br>
  <label for="" class="text-green-900 font-semibold">Place: <span class="text-red-500 text-lg">*</span></label>
  <br>
  <input type="text" name="place" class="border px-2 py-1 outline-none rounded-md w-full border-green-900" placeholder="Enter your Place">
  <br><br>
  <div class="flex justify-between px-6">
    <input type="submit" value="Submit" name="submit" class="px-4 py-1 cursor-pointer bg-green-900 text-white rounded-md font-semibold">
    <input type="submit" value="Details" name="details" class="px-4 py-1 cursor-pointer text-green-900 rounded-md font-semibold border border-green-900">
    <input type="submit" value="Channel" name="channel" class="px-4 py-1 cursor-pointer text-green-900 rounded-md font-semibold border border-green-900">
  </div>
</form>
  
  <!-- <a href="display-info.php" class="text-blue-900 " target="_blank">Display Info</a> -->
<br>

</body>
</html>

</body>
</html>