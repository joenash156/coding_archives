public class MovieApp {
    public static void main(String[] args) throws Exception {
        System.out.println();
		
		MyArrayList<Movie> movies = new MyArrayList<>();
		
		Movie m1 = new Movie("Avatar", 2011, 5.4);
		Movie m2 = new Movie("Spiderman", 2014, 6.7);
		Movie m3 = new Movie("Titanic", 2009, 7.0);
		Movie m4 = new Movie("Ben 10", 2012, 6.2);
		
		Movie[] moviesArr = {m1, m2, m3, m4};
		
		// add movies
		for(Movie movie : moviesArr) {
			movies.add(movie);
		}
		
		// System.out.println(movies);
		
		
		// display movies		
		for(int i = 0; i < movies.size(); i++) {
			System.out.printf("#%d %s %n", i + 1, movies.get(i));
		}
		
		System.out.println();
		
		// get the average rating of movie
		System.out.println("Average rating: " + moviesAverageRating(movies));
		
		System.out.println();
		
		// remove a movie by title from the list
		System.out.printf("%s is deleted from the list %n %n", removeMovieByTitle(movies, "avaTaR"));
		
		// display movies		
		for(int i = 0; i < movies.size(); i++) {
			System.out.printf("#%d %s %n", i + 1, movies.get(i));
		}
		
		
		
		System.out.println();
    }
	
	// static method to calculate the average rating of all the movies in the list
	public static double moviesAverageRating(MyArrayList<Movie> moviesList) {
		// loop through the list to get the rating of each movies
		
		double totalRating = 0;

		for(int i = 0; i < moviesList.size(); i++) {
			Movie movie = moviesList.get(i);
			totalRating += movie.getRating();
		}
		
		return totalRating / moviesList.size();
	}
	
	// static method to remove a movie from the list
	public static String removeMovieByTitle(MyArrayList<Movie> moviesList, String title) {
		for(int i = 0; i < moviesList.size(); i++) {
			Movie movie = moviesList.get(i);
			if(movie.getTitle().toLowerCase().equals(title.toLowerCase())) {
				Movie removedMovie = moviesList.remove(i);
				return removedMovie.getTitle();
			}
		}
		return null;
	}
}
