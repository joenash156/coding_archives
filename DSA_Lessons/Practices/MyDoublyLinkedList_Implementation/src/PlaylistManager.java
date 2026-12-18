public class PlaylistManager {
  private MyDoublyLinkedList<Song> playlist;
  private Node<Song> currentPlaying;
  
  // constructor 
  public PlaylistManager() {
    this.playlist = new MyDoublyLinkedList<>();
    this.currentPlaying = null;
  }

  // add song
  public void addSong(Song song) {
    // check if the list was empty before we add
    boolean wasEmpty = (playlist.getFirst() == null);

    this.playlist.add(song);

    // check if it's the first song being added and set it to current song playing
    if(wasEmpty) {
      this.currentPlaying = playlist.getFirst();
    }
  }

  // method to remove a song
  public void removeSong(Song song) {
    Node<Song> current = playlist.getFirst();

    // check through the playlist and remove song
    while(current != null) {

      // check if the current song matches with the song we want to remove
      if(current.getData().equals(song)) {

        // check if the song is not currently playing
        if(current == this.currentPlaying) {

          // it should change the pointer to the next song if any
          if(current.getNext() != null) {
            this.currentPlaying = current.getNext();

          } else if(current.getPrev() != null) {
              // else it should move the pointer to the previous song in case the next is null
              this.currentPlaying = current.getPrev();

          } else {
              // else the current playing becomes null
              this.currentPlaying = null;
          }

        }
        // else if the song we want to remove is not playing, then you can remove it
        playlist.remove(song);
        return;
        
      }

      current = current.getNext();
    }
  }

  // method to move to the next song in the playlist
  public void playNext() {
    // checks if the current playing is not null and also the next to it is not null as well
    if(this.currentPlaying != null && this.currentPlaying.getNext() != null) {
      this.currentPlaying = this.currentPlaying.getNext();

    } else {
        // else if it's null and there's no song next then current playing becomes null
        this.currentPlaying = null;
    }
  }

  // method to move to the previous song in the playlist
  public void playPrevious() {
    // checks if there is a current song playing and also the previous of the song is not null
    if(this.currentPlaying != null && this.currentPlaying.getPrev() != null) {
      this.currentPlaying = this.currentPlaying.getPrev();

    } else {
        // else if it's null and there's no previous song to play, current playing becomes null
        this.currentPlaying = null;
    }
  }

  // expose a playlist for printing
  public MyDoublyLinkedList<Song> getPlaylist() {
    return this.playlist;
  }

  // method to show current song playing
  public void showCurrentSong() {
    if(this.currentPlaying != null) {
      System.out.println("Now playing: " + this.currentPlaying.getData());

    } else {
      System.out.println("No song is playing");
    }
  }

}
