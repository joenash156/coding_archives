public class Movie {
	
	private String title;
	private int releaseYear;
	private double rating;
	
	// default constructor
	public Movie() {
		
	}
	
	// parameterized constructor
	public Movie(String title, int releaseYear, double rating) {
		this.title = title;
		this.releaseYear = releaseYear;
		this.rating = rating;
	}
	
	// getters
	public String getTitle() {
		return this.title;
	}

	public int getReleaseYear() {
		return this.releaseYear;
	}

	public double getRating() {
		return this.rating;
	}
	
	// setters
	public void setTitle(String title) {
		this.title = title;
	}
	
	public void setReleaseYear(int releaseYear) {
		this.releaseYear = releaseYear;
	}
	
	public void setRating(double rating) {
		this.rating = rating;
	}
	
	// override the toString method
	@Override
	public String toString() {
		return String.format("%s (%d) - %.1f", this.getTitle(), this.getReleaseYear(), this.getRating());
	}

	
}