<?php
  // Connect database.
  include("./includes/database.php");

  // Error messages.
  $username_msg = "Username should be between 2 and 13 characters!";
  $address_msg = "Address should be between 2 and 13 characters!";
  $invalid_email = "Invalid Email Address!";
  $fill_all_fields = "Please input all fields";
  $error_messages = array();

  if($_SERVER["REQUEST_METHOD"] == "POST") {

    $username = $_POST["username"];
    $email = $_POST["email"];
    $phone = $_POST["phone"];
    $address = $_POST["address"];

    // Inputs validation check.
    $username = str_replace(" ", "", $username);
    $username = ucfirst(strtolower(($username)));

    $email = str_replace(" ", "", $email);
    $email = strtolower($email);

    $phone = str_replace(" ", "", $phone);

    $address = str_replace(" ", "", $address);
    $address = ucfirst(strtolower(($address)));

    // Fields empty validation.
    if(empty($username) || empty($email) || empty($phone) || empty($address)) {
      $error_messages[] = $fill_all_fields;
    }
    else {
      // Check email validation.
      if(!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error_messages[] = $invalid_email;
      }

      // Length of inputs validation check.
      if(strlen($username) < 3 || strlen($username) > 12) {
        $error_messages[] = $username_msg;
      }

      if(strlen($address) < 3 || strlen($address) > 12) {
        $error_messages[] = $address_msg;
      }

      if(empty($error_messages)) {
        // Check if details are already present in database.
        $check_query = "SELECT * FROM validate WHERE username = '$username' OR email = '$email'";

        $check_query = mysqli_query($conn, $check_query);

        if(!$check_query) {
          echo '<script>alert("Error checking existing data!")</script>';
        }
        if(mysqli_num_rows($check_query) > 0) {
          $existing_details_error = "Username or Email already exists";
          $error_messages[] = $existing_details_error;
        }

        }

    }

      // Insert query to input details into database.
      $insert_query = "INSERT INTO validate (username, email, phone, address) VALUES ('$username', '$email', '$phone', '$address')";

      try {
        $result = mysqli_query($conn, $insert_query);

        echo '<script>alert("Details inserted successfully!")</script>';
        echo '<script>window.open("form.php", "_self")</script>';

      }
      catch(mysqli_sql_exception) {
        echo "Unable to insert details!";
      }

  }

  $pass = "1234";

  $hash = sha1($pass);
  $hash1 = md5($pass);
  echo $hash . "<br>";
  echo $hash1;


  mysqli_close($conn);
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Form</title>

  <link rel="stylesheet" href="./styles/tailwind.min.css">
  <link rel="stylesheet" href="./styles/fontawesome-free-6.7.2-web/css/all.min.css">

  <style>
    form {
      max-width: 430px;
      min-width: 400px;
    }
  </style>

</head>
<body class="bg-blue-900">
  <main class="flex justify-center h-screen items-center">
    <div class="" id="user-email-exists">
    <span class='ml-3 text-red-700 font-semibold'>
      <?php
        echo isset($existing_details_error)?$existing_details_error:""; 
      ?>
    </span>
    </div>
    <form action="<?php htmlspecialchars($_SERVER["PHP_SELF"])?>" method="post" class="border py-4 px-6 shadow-md rounded-md bg-green-300">
      <p class="text-2xl">Personal details</p>
      <?php
        if(in_array($fill_all_fields, $error_messages)) {
          echo "<span class='ml-3 text-red-700 font-semibold'>{$fill_all_fields}</span>";
        } 
      ?>
      <br>

      <label for="" class="text-green-900 font-semibold">Username: <span class="text-red-500 text-lg">*</span></label>
      <br>
      <input type="text" name="username" class="border px-2 py-1 outline-none rounded-md w-full mb-3 border-green-900" placeholder="Enter your username">
      <?php
        if(in_array($username_msg, $error_messages)) {
          echo "<span class='text-sm ml-3 text-red-700 font-semibold'>{$username_msg}</span>";
        } 
      ?>
      <br>
      <label for="" class="text-green-900 font-semibold">Email: <span class="text-red-500 text-lg">*</span></label>
      <br>
      <input type="email" name="email" class="border px-2 py-1 outline-none rounded-md w-full mb-3 border-green-900" placeholder="Enter your Email">
      <?php
        if(in_array($invalid_email, $error_messages)) {
          echo "<span class='text-sm ml-3 text-red-700 font-semibold'>{$invalid_email}</span>";
        } 
      ?>
      <br>
      <label for="" class="text-green-900 font-semibold">Phone: <span class="text-red-500 text-lg">*</span></label>
      <br>
      <input type="text" name="phone" class="border px-2 py-1 outline-none rounded-md w-full mb-3 border-green-900" placeholder="Enter your Phone number">
      <br>
      <label for="" class="text-green-900 font-semibold">Address: <span class="text-red-500 text-lg">*</span></label>
      <br>
      <input type="text" name="address" class="border px-2 py-1 outline-none rounded-md w-full border-green-900" placeholder="Enter your Address">
      <?php
        if(in_array($address_msg, $error_messages)) {
          echo "<span class='text-sm ml-3 text-red-700 font-semibold'>{$address_msg}</span>";
        } 
      ?>
      <br><br>
      <input type="submit" value="Submit" name="submit" class="px-4 py-1 cursor-pointer bg-green-900 text-white rounded-md font-semibold w-full">
      <!-- <div class="flex justify-between px-6">
        <input type="submit" value="Submit" name="submit" class="px-4 py-1 cursor-pointer bg-green-900 text-white rounded-md font-semibold">
        <input type="submit" value="Details" name="details" class="px-4 py-1 cursor-pointer text-green-900 rounded-md font-semibold border border-green-900">
        <input type="submit" value="Channel" name="channel" class="px-4 py-1 cursor-pointer text-green-900 rounded-md font-semibold border border-green-900">
      </div> -->
    </form>
  </main>
  
</body>
</html>