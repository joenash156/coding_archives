<?php
  session_start();

  include('./includes/include.php');

  error_reporting(E_ALL);
  ini_set('display_errors', 1);

  if($_SERVER['REQUEST_METHOD'] === 'POST') {

    if(!empty($_POST['email']) && !empty($_POST['password'])) {

      $email = filter_input(INPUT_POST, "email", FILTER_SANITIZE_EMAIL);
      $password = filter_input(INPUT_POST, "password", FILTER_SANITIZE_SPECIAL_CHARS);

      // Select Admins info from database.

      $select_query = "SELECT id, password, firstname, email FROM crud_admins WHERE email = '$email'";

      try {
        $result = mysqli_query($connection, $select_query);

        if(mysqli_num_rows($result) > 0) {

          $row = mysqli_fetch_assoc($result);
          $db_id = $row['id'];
          $db_password = $row['password'];
          $db_firstname = $row['firstname'];
          

          if(password_verify($password, $db_password)) {

            $_SESSION['firstname'] = $db_firstname;
            $_SESSION['loggedin'] = true;
            $_SESSION['id'] = $db_id;

            // print_r($_SESSION); // REMOVE THIS AFTER TESTING
            
            header("Location: index.php?index_id=$db_id");
            exit();
          }
          else{
            // echo "Incorrect Passowrd!";
          }
        }
        // else {
        //   echo "User is not found";
        // }
      }
      catch(mysqli_sql_exception) {
        
      }

    }
    // else {
    //   $input_er_message = "Input email and password";
    // }
    
  }

?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>crud | login</title>

  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.1/css/all.min.css"/>
  <link rel="stylesheet" href="./styles/fontawesome-free-6.7.2-web/css/all.min.css">
  <link rel="stylesheet" href="./styles/tailwind.min.css">

  <style>
   
    form {
      min-width: 400px;
    }

  </style>

</head>
<body class="bg-gray-100">
  <main class="flex flex-col justify-center h-screen items-center">
  <p class="font-bold text-4xl pb-4 text-blue-700">ADMIN LOGIN
  </p>
  <?php
        if($_SERVER['REQUEST_METHOD'] === 'POST') {
          if(empty($_POST['email']) || empty($_POST['password'])) {
            echo "<span class='text-red-500 font-semibold mb-1'>Input Email and Passowrd!</span>";
          }
          else {
            if(password_verify($password, $db_password)) {
              
            }
            else{
              echo "<span class='text-red-500 font-semibold mb-1'>Incorrect Password!</span>";
            }
          }
        }
  ?>
  <div class="login-form-container border py-10 px-6 flex rounded bg-white shadow-lg">

    <form action="<?php htmlspecialchars($_SERVER['PHP_SELF'])?>" method="POST" class="flex flex-col">
      <label for="" class="font-semibold text-lg text-gray-800">Email: </label>
      
      <input type="text" placeholder="someone@example.com" class="border p-2 rounded focus:outline-none my-2 text-gray-700 font-semibold focus:border-blue-500" name="email">
      <br>
      <label for="" class="font-semibold text-lg text-gray-800">Password: </label>
      <div class="flex items-center justify-between border p-2 rounded focus:outline-none my-2 focus-within:border-blue-500">
        <input type="password" placeholder="Enter your Password" class="w-full focus:outline-none text-gray-700 font-semibold" id="password-input" name="password">
        <span class="focus:outline-none" id="hide-password-button">
          <i class="fa-solid fa-eye-slash cursor-pointer text-gray-700" id="unhide"></i>
          <i class="unhide fa-solid fa-eye cursor-pointer text-gray-700 hidden" id="hide"></i>
        </span>
      </div>
      <div class="flex justify-between">
        <span class="flex">
        <input type="checkbox" class="cursor-pointer w-3.5 mt-0.5" value="remember-me" name="" id="remember-me">
        <label for="remember-me" class="ml-1 text-gray-700 cursor-pointer font-semibold hover:text-gray-500 transition-all">Remember me
        </label>
        </span>
        <a href="#" class="text-gray-600 font-semibold hover:text-gray-500 transition-all">forgot password?</a>
      </div>
      <button type="submit" class="text-white bg-blue-500 font-bold text-lg rounded-sm py-1.5 cursor-pointer hover:bg-blue-600 mt-10 transition-all focus:outline-none">
      <i class="fa-solid fa-right-to-bracket"></i>
        LOGIN
      </button>
    </form>
  </div>
  </main>
  

  <script src="./scripts/login.js"></script>
</body>
</html>