<?php

  // Start the session
  session_start();

  // Include the database connection file
  include ('includes/database.php');

  // Error messages.
  $email_exists_error_msg = "This Email already exists!";
  $all_fields_error_msg = "Kindly input all fields!";
  $mismatch_password_error_msg = "Password do not match!";
  $weak_password_error_msg = "Password must be at least 6 characters long.";
  $submit_error_msg = "Could not submit your request. Kindly try again later.";

  $error_msg = [];

  // Check if post request is made.
  if($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['submit'])) {
    // Check if the user is already logged in.

    // Check if all inputs are filled.
    if(!empty($_POST['email']) && !empty($_POST['password']) && !empty($_POST['c-password'])) {
      // Get the values from the form
      $email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
      $password = filter_input(INPUT_POST, 'password', FILTER_SANITIZE_STRING);
      $c_password = filter_input(INPUT_POST, 'c-password', FILTER_SANITIZE_STRING);

      // Check if the email is valid and not already registered
      $stmt = $conn->prepare("SELECT * FROM users WHERE email=?");
      $stmt->bind_param("s", $email); 
      $stmt->execute();
      $result = $stmt->get_result();

      if(mysqli_num_rows($result) > 0) {
        $error_msg[] = $email_exists_error_msg;
      } 
      else {
        // Check if the password is at least 6 characters long
        if(strlen($password) < 6) {
          $error_msg[] = $weak_password_error_msg;
        }
        else {
          // Check if the password and confirm password match
          if($password !== $c_password) {
            $error_msg[] = $mismatch_password_error_msg;
          }
          else {
            // Hash the password
            $hashed_password = password_hash($password, PASSWORD_BCRYPT);

            // Prepare the SQL statement to prevent SQL injection
            $stmt = $conn->prepare("INSERT INTO users (email, user_password) VALUES (?, ?)");
            $stmt->bind_param("ss", $email, $hashed_password);
            
            // Execute the statement
            if($stmt->execute()) {

              // get the last inserted ID
              $id = $conn->insert_id;
              // Crete session variables
              $_SESSION['user_id'] = $id; // Get the last inserted ID
              $_SESSION['email'] = $email; // Get the email from the form
      
              // Redirect to the registration page to insert username.
              header("Location: register.php");
              exit();
            }
            else {
              $error_msg[] = $submit_error_msg;
            }
            $stmt->close();
          }
          
        }
        
      }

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
  <title>RPS | Sign Up</title>

  <?php
    // Include the links.php file to load the styles and scripts
    include ('links.php');
  ?>

  <link rel="icon" type="image/png" href="./images/Photo-2.jpg">


</head>
<body class="bg-[url('./images/background.png')] bg-contain lg:bg-cover lg:bg-no-repeat font-overpass [@media(min-width:100px)_and_(max-width:350px)]:pt-9">

  <div class="fixed right-0 left-0 top-0 bg-gray-100 flex h-8 justify-center items-center space-x-2">
    <a href="index.php" class="text-gray-600 mt-1 text-lg"><i class="fas fa-arrow-left"></i></a>
    <div class="bg-gray-100 border border-gray-300 rounded-xl w-1/2 md:w-1/3 flex h-4 text-xs">
      <div class="w-1/2 bg-blue-500 rounded-l-xl px-1 text-blue-500">
        1
      </div>
      <div>

      </div>
    </div>
    <span class="bg-gray-100 text-sm text-gray-700">50%</span>
  </div>
  

  <main class="flex justify-center items-center flex-col h-screen">

    <div class="bg-gray-100 shadow:md shadow-blue-500 rounded-sm min-w-80 md:min-w-[420px] text-center mb-1 py-1 [@media(min-width:500px)_and_(max-width:766px)]:min-w-[400px]">
      <p class="text-blue-600 font-bold text-2xl">Welcome!</p>
      <p class="text-gray-800 text-sm">Create an account</p>


    </div>
    <form action="<?php htmlspecialchars($_SERVER['PHP_SELF']) ?>" method="post" class="bg-gray-100 flex flex-col pt-6 pb-4 px-4 rounded-sm min-w-80 min-h-80 md:min-w-[420px] md:min-h-96  shadow-md shadow-blue-800 overflow-y-scroll no-scrollbar [@media(min-width:500px)_and_(max-width:766px)]:min-w-[400px]">

      <!-- display error message -->
      <?php
        if(!empty($error_msg)){
          echo "<span class='text-center mb-2 text-sm text-red-500 font-semibold'>{$error_msg[0]}</span>";
          }

      ?>

      <div class="flex flex-col font-semibold text-gray-700 mb-6 border p-1 rounded hover:border-blue-300 focus-within:border-blue-500 transition-all bg-white group">
        <label for="email" class="mb-1">
        <i class="fa-solid fa-envelope text-blue-600"></i>
          Email</label>
        <input type="text" class="font-normal px-1 outline-none" name="email" id="email" placeholder="johndoe@example.com" required>
      </div>
      <div class="flex flex-col font-semibold text-gray-700 mb-4 border p-1 rounded hover:border-blue-300 focus-within:border-blue-500 transition-all bg-white group">
        <label for="email" class="mb-1">
        <i class="fa-solid fa-lock text-blue-600"></i>
          Password</label>
        <div class="flex items-center justify-between">
          <input type="password" class="font-normal px-1 outline-none w-full" name="password" id="password-input" placeholder="Enter your password" required>
          <span id="hide-password-button">
            <i class="fa-solid fa-eye-slash cursor-pointer text-blue-600" id="hide"></i>
            <i class="unhide hidden fa-solid fa-eye cursor-pointer text-blue-600" id="unhide"></i>
          </span>
        </div>
      </div>
      <div class="flex flex-col font-semibold text-gray-700 mb-4 border p-1 rounded hover:border-blue-300 focus-within:border-blue-500 transition-all bg-white group">
        <label for="email" class="mb-1">
        <i class="fa-solid fa-lock text-blue-600"></i>
          Confirm Password</label>
        <div class="flex items-center justify-between">
          <input type="password" class="font-normal px-1 outline-none w-full" name="c-password" id="password-input" placeholder="Confirm your password" required>
        </div>
      </div>

      
      <button type="submit" class="py-1.5 mt-6 mb-3 rounded-sm bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all focus:outline-none w-full" name="submit">
        <i class="fas fa-arrow-right"></i>
        CONTINUE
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