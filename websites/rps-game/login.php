<?php
  //start the session
  session_start();

  // Include the database connection file
  include ('includes/database.php');

  // Error messages.
  $all_fields_error_msg = "Kindly input all fields!";
  $email_does_not_exist_error_msg = "No user found!";
  $wrong_password_error_msg = "Incorrect password!";
  $submit_error_msg = "Could not submit your request. Kindly try again later.";

  $error_msg = [];

  // Check if post request is made.
  if($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['login'])) {
    // Check if all inputs are filled
    if(!empty($_POST['email']) && !empty($_POST['password'])) {
      // Get the values from the form
      $email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
      $password = filter_input(INPUT_POST, 'password', FILTER_SANITIZE_STRING);

      // Prepare the SQL statement to prevent SQL injection
      $stmt = $conn->prepare("SELECT * FROM users WHERE email=?");
      $stmt->bind_param("s", $email); 
      $stmt->execute();
      $result = $stmt->get_result();

      // Check if the email exists in the database
      if(mysqli_num_rows($result) > 0) {
        // Fetch the user data
        $row = mysqli_fetch_assoc($result);
        $id = $row['user_id'];
        $email = $row['email'];
        $user_name = $row['user_name'];
        // Verify the password
        if(password_verify($password, $row['user_password'])) {
          // Set session variables
          $_SESSION['user_id'] = $id; // Store the user ID in the session
          $_SESSION['email'] = $email; // Store the email in the session
          $_SESSION['user_name'] = $user_name; // Store the username in the session

          // Redirect to the homepage or dashboard
          header("Location: rps-game.php");
          exit();
        } else {
          $error_msg[] = $wrong_password_error_msg;
        }
      } else {
        $error_msg[] = $email_does_not_exist_error_msg;
      }
    } else {
      $error_msg[] = $all_fields_error_msg;
    }
  }

?>


<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RPS | Login</title>

  <?php
    // Include the links.php file to load the styles and scripts
    include ('links.php');
  ?>

  <link rel="icon" type="image/png" href="./images/Photo-2.jpg">

</head>
<body class="bg-[url('./images/background.png')] bg-contain lg:bg-cover lg:bg-no-repeat font-overpass">

  <main class="flex justify-center items-center flex-col h-screen">

    <div class="bg-gray-100 shadow:md shadow-blue-500 rounded-sm min-w-80 md:min-w-[420px] [@media(min-width:500px)_and_(max-width:766px)]:min-w-[400px] text-center mb-1 py-1">
      <p class="text-blue-600 font-bold text-2xl">Welcome!</p>
      <p class="text-gray-800 text-sm">Login to continue</p>
    </div>
    <form action="<?php htmlspecialchars($_SERVER['PHP_SELF']) ?>" method="post" class="bg-gray-100 flex flex-col pt-6 pb-4 px-4 rounded-sm min-w-80 min-h-80 md:min-w-[420px] md:min-h-96  shadow-md shadow-blue-800 overflow-y-scroll no-scrollbar [@media(min-width:500px)_and_(max-width:766px)]:min-w-[400px]">

      <!-- display error message -->
      <?php
        if(!empty($error_msg)){
          echo "<span class='text-center mb-2 text-sm text-red-500 font-semibold'>{$error_msg[0]}</span>";
          }

      ?>

      <div class="flex flex-col font-semibold text-gray-700 mb-6 border p-1 rounded hover:border-blue-300 focus-within:border-blue-500 transition-all bg-white group">
        <label for="email" class="mb-1 text-lg">
        <i class="fa-solid fa-envelope text-blue-600"></i>
          Email</label>
        <input type="text" class="font-normal px-1 outline-none" name="email" id="email" placeholder="johndoe@example.com" required>
      </div>
      <div class="flex flex-col font-semibold text-gray-700 mb-4 border p-1 rounded hover:border-blue-300 focus-within:border-blue-500 transition-all bg-white group">
        <label for="email" class="mb-1 text-lg">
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

      <div class="flex justify-between items-center ">
        <div class="flex items-center">
          <input type="checkbox" class="mr-1 cursor-pointer mb-0.5" name="" id="remember-me">
          <label for="remember-me" class="text-gray-500 cursor-pointer text-sm">Remember me</label>
        </div>
        <a href="#" class="text-gray-700 text-sm hover:text-gray-500 transition-all">Forgot password?
        </a>
      </div>
      <button type="submit" class="py-1.5 mt-6 mb-3 rounded-sm bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all focus:outline-none w-full" name="login">
        <i class="fa-solid fa-right-to-bracket"></i>
        LOGIN
      </button>

      <div class="flex items-center flex-row">
        <hr class="flex-grow border-gray-300">
        <span class="text-sm text-gray-500 mx-2">or login with</span>
        <hr class="flex-grow border-gray-300">
      </div>

      <div class="flex items-center justify-center space-x-4 text-xl text-gray-700 mt-2">
        <a href="#" class="border rounded-full border-gray-400 p-2 flex transition-transform hover:-translate-y-1 hover:text-blue-600"><i class="fab fa-facebook"></i></a>
        <a href="#" class="border rounded-full border-gray-400 p-2 flex transition-transform hover:-translate-y-1 hover:text-red-600"><i class="fab fa-google"></i></a>
      </div>

    </form>

    <div class="bg-gray-100 shadow:md shadow-blue-500 py-3 rounded-sm min-w-80 md:min-w-[420px] text-center mt-1 [@media(min-width:500px)_and_(max-width:766px)]:min-w-[400px]">
      <p class="text-gray-800">You don't have an account? <a href="signup.php" class="text-blue-600 hover:text-blue-500 transition-all">Sign Up</a>!</p>
    </div>

    <script>
      
    </script>

  </main>

  <script src="./scripts/login.js"></script>
</body>
</html>