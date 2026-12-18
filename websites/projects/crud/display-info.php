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

?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Display info</title>
  <link rel="stylesheet" href="tailwind.min.css">
  <link rel="stylesheet" href="./styles/fontawesome-free-6.7.2-web/css/all.min.css">
  <link rel="stylesheet" href="./styles/tailwind.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.1/css/all.min.css"/>


  <style>

    table td,th {
      padding-top: 0.6rem;
      padding-bottom: 0.6rem;
      padding-right: 1rem;
      padding-left: 1rem;
     }

     table td{
      border: 1px solid rgba(0, 0, 0, 0.13);
     }

     tr:nth-child(even) {
      background-color: rgba(0, 250, 0, 0.2);
     }

  </style>
</head>
<body class="flex flex-col justify-center items-center h-screen bg-gray-100">

  <header>
    <?php
      include('./includes/header.php');
    ?>
  </header>
  <p class="text-green-900 text-2xl font-semibold">STUDENTS DETAILS</p>
  <!-- <i class="fa-solid fa-trash"></i> -->
  <br><br>

  <!-- Table for students details -->
  <table class="shadow-xl ">
    
    <tbody>
      <?php
        // MySQL query to fetch information from database.
        $select_query = "SELECT * FROM crud";

        try {

          $result = mysqli_query($connection, $select_query);
          $i = 1;
          
          // Display details in table if there's any detail.
          if(mysqli_num_rows($result) > 0) {

            echo "  <thead >
                      <tr class='bg-green-900 text-white'>
                        <th class='rounded-tl-md'>ID</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Place</th>
                        <th class='rounded-tr-md'>Action</th>
                      </tr>
                    </thead>";

            while($row = mysqli_fetch_assoc($result)) {
              $id = $row['id'];
              $username = $row['username'];
              $email = $row['email'];
              $phone = $row['phone'];
              $place = $row['place'];
  
              echo "
                    <tr class='bg-white'>
                      <td>$i</td>
                      <td>$username</td>
                      <td>$email</td>
                      <td>$phone</td>
                      <td>$place</td>
                      <td>
                        <a href = 'update.php?update_id=$id' target = '' class='text-yellow-800'><i class='fa-solid fa-pen-to-square'></i></a>
                        <a href = 'delete.php?delete_id=$id' class='text-red-600 ml-4'><i class='fa-solid fa-trash'></i></a>
                      </td>
                    </tr>";
              $i = $i + 1;
            }
          }
          else {
            echo "<p class = 'text-red-600 font-semibold text-lg'>No details is available!";
          }
          
        }
        catch(mysqli_sql_exception) {
          echo "Failed!";
        }
         
      ?>
    </tbody>
  </table>


</body>
</html>