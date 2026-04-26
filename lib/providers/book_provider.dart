import 'package:flutter/material.dart';
import '../models/book_model.dart';
import '../services/api_service.dart';

class BookProvider with ChangeNotifier {
  List<Book> books = [];
  bool isLoading = false;
  String error = "";

  Future<void> fetchBooks(String token) async {
    isLoading = true;
    notifyListeners();

    try {
      final data = await ApiService().getBooks(token);
      books = data.map<Book>((e) => Book.fromJson(e)).toList();
      error = "";
    } catch (e) {
      error = e.toString();
    }

    isLoading = false;
    notifyListeners();
  }
}