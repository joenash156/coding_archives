public class Main {
    public static void main(String[] args) throws Exception {
        System.out.println();

        PlaylistManager playlistManager = new PlaylistManager();

        // create three songs
        Song s1 = new Song("Blinding Lights", "The Weekend", 3.45);
        Song s2 = new Song("Shape of You", "Ed Sheeran", 4.20);
        Song s3 = new Song("Someone Like You", "Adele", 4.50);

        Song[] songs = {s1, s2, s3};

        // add the songs to the playlist manager
        for (Song song : songs) {
            playlistManager.addSong(song);
        }

        // Print the playlist forward
        playlistManager.getPlaylist().displayForward();

        System.out.println(); 

        // print the playlist backward
        playlistManager.getPlaylist().displayBackward();

        System.out.println();

        
        // Play the first song and step forward twice to show sequential navigation.

        // show the song playing
        playlistManager.showCurrentSong();

        System.out.println();

        for(int i = 0; i < 2; i++) {
            playlistManager.playNext();
            playlistManager.showCurrentSong();
        }

        System.out.println();

        // 5. Remove one song
        System.out.println("\n=== Removing Song ===");
        playlistManager.removeSong(s2);

        // Print updated list
        System.out.println("\n=== Updated Playlist Forward ===");
        playlistManager.getPlaylist().displayForward();

        System.out.println("\n=== Updated Playlist Backward ===");
        playlistManager.getPlaylist().displayBackward();

        // 6. Verify navigation still works
        System.out.println("\n=== After Removal Navigation ===");
        playlistManager.showCurrentSong();
        playlistManager.playNext();
        playlistManager.showCurrentSong();
        

        System.out.println();
    }
}
// public class Main {
//     public static void main(String[] args) throws Exception {
//         System.out.println();

//         Integer[] numbers1 = {10, 20, 30, 40};

//         Double[] numbers2 = {2.5, 3.8, 7.4, 9.1};

//         GenericMethod.print(numbers1);

//         GenericMethod.print(numbers2);

//         // List<Integer> intLs = new List<>();
//         // List<Double> douLs = new List<>();
//         // List<Float> flLs = new List<>();

//         // intLs.add(20);
//         // douLs.add(5.6);

//         // flLs.add(1.2f);
//         // flLs.add(1.5f);

//         // System.out.println(intLs.get(0));
//         // System.out.println(flLs.get(9));

//         int[] l = {5, 6, 2, 7, 9, 4, 1, 8, 0, 3};
//         int[] p = {1, 3, 4, 5, 7};

//         int[] result = printouts(l, p);

//         for(int value : result) {
//             System.out.print(value + " ");
//         }

        
//         System.out.println();
//         System.out.println();
//     }


//     public static int[] printouts(int[] L, int[] P) {
//         int[] result = new int[P.length];

//         for(int i = 0; i < P.length; i++) {
//             result[i] = L[P[i]];
//         }

//         return result;
//     }

// }
