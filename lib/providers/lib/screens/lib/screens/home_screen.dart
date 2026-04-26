import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/book_provider.dart';
import '../providers/auth_provider.dart';
import '../widgets/book_card.dart';
import 'detail_screen.dart';

class HomeScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final bookProvider = Provider.of<BookProvider>(context);
    final auth = Provider.of<AuthProvider>(context);

    return Scaffold(
      appBar: AppBar(title: Text("E-Library")),
      body: FutureBuilder(
        future: bookProvider.fetchBooks(auth.token!),
        builder: (context, snapshot) {
          if (bookProvider.isLoading) {
            return Center(child: CircularProgressIndicator());
          } else if (bookProvider.error.isNotEmpty) {
            return Center(child: Text(bookProvider.error));
          } else {
            return ListView(
              children: bookProvider.books.map((book) {
                return BookCard(
                  book: book,
                  onTap: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (_) => DetailScreen(book: book),
                      ),
                    );
                  },
                );
              }).toList(),
            );
          }
        },
      ),
    );
  }
}