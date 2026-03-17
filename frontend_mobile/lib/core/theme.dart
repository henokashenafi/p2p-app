import 'package:flutter/material.dart';

class AppTheme {
  static final darkTheme = ThemeData(
    useMaterial3: true,
    brightness: Brightness.dark,
    scaffoldBackgroundColor: const Color(0xFF000000), // Pure Black
    colorScheme: const ColorScheme.dark(
      primary: Color(0xFFD4AF37), // Classic Gold
      secondary: Color(0xFFD4AF37), // Gold Accent
      surface: Color(0xFF000000), // Pure Black
      onPrimary: Colors.black,
      onSecondary: Colors.black,
      onSurface: Color(0xFFFFFFFF), // Pure White
    ),
    textTheme: const TextTheme(
      bodyMedium: TextStyle(color: Color(0xFFFFFFFF)), // Pure White
    ),
  );
}
