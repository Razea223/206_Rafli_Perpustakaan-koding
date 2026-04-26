import 'package:flutter/material.dart';
import '../models/book_model.dart';

class DetailScreen extends StatelessWidget {
  final Book book;

  const DetailScreen({required this.book});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(book.title)),
      body: Padding(
        padding: EdgeInsets.all(16),
        child: Text(book.description),
      ),
    );
  }
}