<?php

  // start the session
  session_start();

  // Include the database connection file
  include ('includes/database.php');

  // Check if the user is already logged in
  if(!isset($_SESSION['user_id'])) {
    // destroy the session
    session_destroy();
    header("Location: index.php");
    exit();
  }

?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Rock Paper Scissors</title>

 
  <?php
    // Include the links.php file to load the styles and scripts
    include ('links.php');
  ?>

  <link rel="icon" type="image/png" href="./images/Photo-2.jpg">



</head>
<body class="bg-gray-900 text-white flex justify-center items-center h-screen transition-all">
  <main class="main-section text-center">

    <form action="logout.php" metho="post">
      <button class="bg-red-500 hover:bg-red-600 transition-all text-white font-semibold px-4 py-2 rounded-sm focus:outline-none mb-2" name="logout" type="submit">Logout</button>
    </form>

    <span class="theme-button"></span>

    <!-- <button class="theme-button font-semibold text-lg focus:outline-none border py-1 px-2 rounded" id="theme-button">
      <span class="light hidden">
        <i class="fa-solid fa-sun"></i>
      </span>
      <span class="dark">
        <i class="fa-solid fa-moon"></i>
      </span>
      
    </button> -->

    <h2 class="my-2 md:my-1 text-2xl md:text-4xl font-semibold">Rock Paper Scissors</h2>
  
    <button class="move-button rounded-full p-2 border-4 border-white focus:outline-none hover:bg-blue-100 hover:border-red-300 transition-all text-white mx-3" onclick="

    playGame('rock')

    ">
      <img src="./images/rock-emoji.png" alt="" class="md:w-36 w-24">
    </button>

    <button class="move-button p-2 focus:outline-none transition-all border-4 border-white rounded-full mx-3 hover:bg-blue-100 hover:border-red-300" onclick="

    playGame('paper')

    ">
      <img src="./images/paper-emoji.png" alt="" class="md:w-36 w-24">
    </button>
    <button class="move-button p-2 focus:outline-none transition-all border-4 border-white rounded-full mx-3 hover:bg-blue-100 hover:border-red-300" onclick="

    playGame('scissors');

    ">
      <img src="./images/scissors-emoji.png" alt="" class="md:w-36 w-24">
    </button>

    <p class="py-1 font-semibold text-lg md:my-4" id="js-result">
      <!-- Displays the results of the game -->
    </p>

    <p class="md:py-1 flex justify-center items-center" id="js-moves">
    <!-- Displays the moves of the game -->
    </p>

    <p class="md:py-5 text-lg py-1" id="js-score">
      <!-- Displays the score of the game -->
    </p>

    <button class="rounded-sm px-2 py-2 focus:outline-none bg-red-500 hover:bg-red-600 transition-all text-white font-semibold" onclick="

    score.wins = 0;
    score.loses = 0;
    score.ties = 0;
    localStorage.removeItem('score');
    updateScoreElement();

    document.querySelector('#js-result').innerHTML = '';

    document.querySelector('#js-moves').innerHTML = ``;

    ">Reset Score</button>
  </main>

  <div class="bg-gray-900 fixed bottom-0 left-0 right-0">
    <ul class="flex items-center justify-center space-x-8 pb-1 pt-2 font-bold text-lg">
      <li class="flex flex-col items-center cursor-pointer text-yellow-500"><i class="fas fa-home"></i><span>Home</span></li>
      <li class="flex flex-col items-center cursor-pointer"><i class="fas fa-cog"></i><span>Setting</span></li>
      <li class="flex flex-col items-center cursor-pointer"><i class="fas fa-user"></i><span>Profile</span></li>
      <li class="flex flex-col items-center cursor-pointer"><i class="fas fa-bars"></i><span>More</span></li>
    </ul>
  </div>
  

  

  <script src="./scripts/rock-paper-scissors.js"></script>

</body>
</html>