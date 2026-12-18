<?php

  // Start the session
  session_start(); 

  // Check if the user is already logged in
  if(!isset($_SESSION['user_id'])) {
    // destroy the session
    session_destroy();
    header("Location: index.php");
    exit();
  }

  // Include the database connection file
  include ('includes/database.php');

  // Error messages.
  $all_fields_error_msg = "Kindly input your Username!";
  $submit_error_msg = "Could not submit your request. Kindly try again later.";

  $error_msg = [];

  // check if the user is already registered to generate a session id and email
  if(isset($_SESSION['user_id']) || isset($_SESSION['email'])) {
    $id = $_SESSION['user_id'];
    $email = $_SESSION['email'];
  }

  // echo "<p class='fixed bottom-0 bg-white text-lg ml-4'>$id</p>";

  // Query to update the user table with the username
  if($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['register'])) {
    // Check if all inputs are filled
    if(!empty($_POST['username'])) {
      // Get the values from the form
      $username = filter_input(INPUT_POST, 'username', FILTER_SANITIZE_STRING);

      // Prepare the SQL statement to prevent SQL injection
      $stmt = $conn->prepare("UPDATE users SET user_name=? WHERE user_id=?");
      // Check if the statement was prepared successfully
      if (!$stmt) {
          die("Prepare failed: " . $conn->error); // Debugging statement
      }
      $stmt->bind_param("si", $username, $id);
      
      // Execute the statement
      if($stmt->execute()) {
        
        // Redirect to the login page
        header("Location: login.php");
        exit();
      }
      else {
        $error_msg[] = $submit_error_msg;
      }
      // Close the statement and connection
      $stmt->close();
      $conn->close();
      
      // Clear the session after the process is done
      session_unset();
      session_destroy();
    }
    else {
      $error_msg[] = $all_fields_error_msg;
    }
  }

   
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RPS | Register</title>

  <?php
    // Include the links.php file to load the styles and scripts
    include ('links.php');
  ?>

  <link rel="icon" type="image/png" href="./images/Photo-2.jpg">


</head>
<body class="bg-[url('./images/background.png')] bg-contain lg:bg-cover lg:bg-no-repeat font-overpass [@media(min-width:100px)_and_(max-width:350px)]:pt-9">

  <div class="fixed right-0 left-0 top-0 bg-gray-100 flex h-8 justify-center items-center space-x-2">
    <a href="signup.php" class="text-gray-600 mt-1 text-lg"><i class="fas fa-arrow-left"></i></a>
    <div class="bg-gray-100 border border-gray-300 rounded-xl w-1/2 md:w-1/3 flex h-4 text-xs">
      <div class="w-1/2 bg-blue-500 rounded-l-xl px-1 text-blue-500">
        1
      </div>
      <div class="w-1/2 bg-blue-500 rounded-r-xl px-1 text-blue-500">
        1
      </div>
    </div>
    <span class="bg-gray-100 text-sm text-gray-700">100%</span>
  </div>
  

  <main class="flex justify-center items-center flex-col h-screen">

    <div class="bg-gray-100 shadow:md shadow-blue-500 rounded-sm min-w-80 md:min-w-[420px] text-center mb-1 py-1 [@media(min-width:500px)_and_(max-width:766px)]:min-w-[400px]">
      <p class="text-blue-600 font-bold text-2xl">Welcome!</p>
      <p class="text-gray-800 text-sm">Provide your username</p>
    </div>
    <form action="<?php htmlspecialchars($_SERVER['PHP_SELF']) ?>" method="post" class="bg-gray-100 flex flex-col pt-6 pb-4 px-4 rounded-sm min-w-80 md:min-w-[420px] shadow-md shadow-blue-800 overflow-y-scroll no-scrollbar [@media(min-width:500px)_and_(max-width:766px)]:min-w-[400px]">

      <?php
        // Display error messages if any
        if(!empty($error_msg)){
          echo "<span class='text-center mb-2 text-sm text-red-500 font-semibold'>{$error_msg[0]}</span>";
          }

        echo "<span class='text-center mb-2 text-green-600 font-semibold'>$email</span>";
      ?>

      <div class="flex flex-col font-semibold text-gray-700 mb-3 border p-1 rounded hover:border-blue-300 focus-within:border-blue-500 transition-all bg-white group">
        <label for="email" class="mb-1">
        <i class="fas fa-user text-blue-600"></i>
          Username</label>
        <input type="text" class="font-normal px-1 outline-none" name="username" id="email" placeholder="JohnDoe" required>
      </div>

      
      <button type="submit" class="py-1.5 mt-6 mb-3 rounded-sm bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all focus:outline-none w-full" name="register">
        <i class="fas fa-user-plus"></i>
        REGISTER
      </button>


    </form>

    <div class="bg-gray-100 shadow:md shadow-blue-500 py-3 rounded-sm min-w-80 md:min-w-[420px] text-center mt-1 [@media(min-width:500px)_and_(max-width:766px)]:min-w-[400px]">
      <p class="text-gray-800">You already have an account? <a href="login.php" class="text-blue-600 hover:text-blue-500 transition-all">Login</a>!</p>
    </div>

    <script>
      
    </script>

  </main>

  <script src="./scripts/login.js"></script>
</body>
</html>