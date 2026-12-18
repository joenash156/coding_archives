
<!DOCTYPE html>
<html>
    <div class="heading bg-gray-300 fixed top-0 right-0 left-0 flex justify-between items-center h-12">
    <div class="w-1/3 ml-4 flex items-center">
      <span class="flex text-lg font-semibold mr-4">Hello,
      <?php echo "<span class='ml-1'>{$firstname}!</span>"?>
      </span>
      
      <ul class="flex  items-center text-lg font-semibold text-gray-700">
        <li class=""><a href="index.php" class="ml-2 px-2 hover:bg-blue-500 py-2 transition-all hover:text-white">Home</a></li>
        <li class=""><a href="#" class="ml-2 px-2 hover:bg-blue-500 py-2 transition-all hover:text-white">Profile</a></li>
        <li class=""><a href="display-info.php" class="ml-2 px-2 hover:bg-blue-500 py-2 transition-all hover:text-white">Details</a>
        </li>
      </ul>
    </div>
    <div class="flex mr-4">
      <form action="logout.php" method="post" class="flex justify-end">
        <button type="submit" class="px-2 transition-all focus:outline-none border bg-red-600 text-white font-semibold rounded py-1.5 px-3 hover:bg-red-500">
          Logout
          <i class="fas fa-sign-out-alt"></i>
          <!-- <i class="fas fa-arrow-right-from-bracket"></i> -->
        </button>
      </form>
    </div>
  </div>
</html>