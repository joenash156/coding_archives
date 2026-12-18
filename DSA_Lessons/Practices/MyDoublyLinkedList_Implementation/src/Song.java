public class Song {
  // data fields
  private String title;
  private String artist;
  private double duration; // this is in minute

  public Song() {}

  public Song(String title, String artist, double duration) {
    this.title = title;
    this.artist = artist;
    this.duration = duration;
  }

  // getters

  public String getTitle() {
    return this.title;
  }

  public String getArtist() {
    return this.artist;
  }

  public double getDuration() {
    return this.duration;
  }

  // override the equals method for songs to be compared and matched by title
  @Override
  public boolean equals(Object obj) {
    if(this == obj) return true;
    if(!(obj instanceof Song)) return false;

    Song other = (Song) obj;
    return (other.title != null && this.title.equals(other.title));
  }
  
  // override the toString for cleaner songs output
  @Override
  public String toString() {
    return String.format("\"%s\" by %s (%.2f)", this.title, this.artist, this.duration);
  }
  
}
