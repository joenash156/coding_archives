<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RPS | Homepage</title>

  <?php
    // Include the links.php file to load the styles and scripts
    include ('links.php');
  ?>

  <link rel="icon" type="image/png" href="./images/Photo-2.jpg">

  <style>
    /* body {
      background-image: url('./images/background.png');
      background-size: cover;
      background-repeat: no-repeat;
    } */
  </style>

</head>
<body class="bg-[url('./images/background.png')] bg-contain lg:bg-cover lg:bg-no-repeat">
  <main class="flex justify-center items-center flex-col h-screen">
    <img src="./images/hello-animate.svg" alt="hello-image" class="w-96 md:w-1/3">

    <p class="bg-gray-200 mb-2 rounded-sm md:px-6 px-1 py-1 font-semibold text-gray-600">Play Rock-Paper-Scissors game online.</p>

    <div class="bg-gray-200 shadow shadow-blue-500 py-3 rounded-sm md:px-10 px-4 font-normal text-center mb-10">
      <p class="text-gray-800"><a href="signup.php" class="text-blue-600 hover:text-blue-500 transition-all">Sign Up</a> now!</p>
      <div class="flex items-center flex-row">
        <hr class="flex-grow border-gray-300">
        <span class="font-light text-gray-500 mx-2">OR</span>
        <hr class="flex-grow border-gray-300">
      </div>
      <p class="text-gray-800">You have an account already? <a href="login.php" class="text-blue-600 hover:text-blue-500 transition-all">Login</a>.</p>
    </div>

  </main>
  
</body>
</html>